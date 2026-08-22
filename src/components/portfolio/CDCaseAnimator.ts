import * as THREE from 'three';
import gsap from 'gsap';

const NODE_NAMES = {
  root: 'Sketchfab_model',
  cd: 'CD_1_12',
  caseBack: 'Case Back_2_3',
  caseFront: 'Case Front_0_9',
};

const COVER_MATERIAL_NAME = 'Cover';

export interface CDCaseAnimatorOptions {
  ejectDistance?: number;
  localSpinAxis?: THREE.Vector3;
  spinAxis?: 'x' | 'y' | 'z';
}

export class CDCaseAnimator {
  root: THREE.Object3D;
  cd: THREE.Object3D | null = null;
  caseFront: THREE.Object3D | null = null;

  private _cdInitialQuat: THREE.Quaternion;

  private _ejectedPos: THREE.Vector3;
  private _retractedPos: THREE.Vector3;
  private _idleTween: gsap.core.Tween | null = null;
  private _isTransitioning: boolean = false;
  
  // Animation loop properties
  private _isSpinning: boolean = false;
  private _spinSpeed: number = 0;
  private _tickerCallback = this._updateSpin.bind(this);
  
  private _textureLoader: THREE.TextureLoader;
  private _textureCache: Map<string, THREE.Texture>;

  constructor(gltfScene: THREE.Object3D, opts: CDCaseAnimatorOptions = {}) {
    this.root = gltfScene;
    this.cd = gltfScene.getObjectByName(NODE_NAMES.cd) || null;
    this.caseFront = gltfScene.getObjectByName(NODE_NAMES.caseFront) || null;

    if (!this.cd) {
      console.warn('[CDCaseAnimator] CD_1_12 node not found in glTF scene.');
    }

    this._cdInitialQuat = this.cd ? this.cd.quaternion.clone() : new THREE.Quaternion();

    // The CD is exported in the glTF file at its natural partially-ejected position
    this._ejectedPos = this.cd ? this.cd.position.clone() : new THREE.Vector3();
    
    // In Case Back local space, moving +1.1 along Z retracts the CD fully inside the case tray
    const retractOffset = new THREE.Vector3(0, 0, 1.1);
    this._retractedPos = this._ejectedPos.clone().add(retractOffset);
    
    this._textureLoader = new THREE.TextureLoader();
    this._textureCache = new Map();

    gsap.ticker.add(this._tickerCallback);

    this._startIdleBreathing();
  }

  playSpin(opts: { speed?: number } = {}) {
    this._spinSpeed = opts.speed ?? 1.6;
    if (this._isTransitioning || !this.cd) return;
    this._stopIdleBreathing();
    this._isSpinning = true;
  }

  pauseSpin() {
    this._isSpinning = false;
    this._startIdleBreathing();
  }

  private _updateSpin(time: number, deltaTime: number, frame: number) {
    if (!this._isSpinning || !this.cd) return;
    
    // deltaTime is in milliseconds from GSAP ticker, convert to seconds
    const deltaSec = deltaTime / 1000;
    
    // Rotate the CD mesh locally around its own Y axis, respecting its matrix
    this.cd.rotateY(this._spinSpeed * deltaSec);
  }

  async transitionToNext(nextCoverUrl: string): Promise<void> {
    if (this._isTransitioning) return;
    this._isTransitioning = true;
    
    this._isSpinning = false;
    this._stopIdleBreathing();
    
    if (this.cd) {
      this.cd.quaternion.copy(this._cdInitialQuat);
    }

    // Preload texture in parallel to avoid frame drops during rotation
    const texturePromise = this.loadTexture(nextCoverUrl);

    return new Promise<void>((resolve) => {
      const tl = gsap.timeline({
        onComplete: () => {
          this._isTransitioning = false;
          this._startIdleBreathing();
          resolve();
        }
      });

      const totalDuration = 1.6;

      // 1) CD retracts into the case smoothly at the beginning of the spin
      if (this.cd) {
        tl.to(this.cd.position, {
          x: this._retractedPos.x,
          y: this._retractedPos.y,
          z: this._retractedPos.z,
          duration: totalDuration * 0.35,
          ease: 'power2.inOut'
        }, 0);
      }

      // 2) Entire 360 degree case flip around vertical Y axis
      tl.to(this.root.rotation, {
        y: `+=${Math.PI * 2}`,
        duration: totalDuration,
        ease: 'power3.inOut'
      }, 0);

      // 2b) Subtle secondary wobble on Z axis during flip
      tl.to(this.root.rotation, {
        z: '+=0.045',
        duration: totalDuration * 0.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: 1
      }, 0);

      // 3) Change cover texture at midpoint (~50%) when back faces camera
      tl.call(async () => {
        try {
          const texture = await texturePromise;
          this.applyCoverTexture(texture);
        } catch (err) {
          console.error('[CDCaseAnimator] Failed to apply cover texture:', err);
        }
      }, [], totalDuration * 0.5);

      // 4) CD smoothly ejects back out near the end with elastic feel
      if (this.cd) {
        tl.to(this.cd.position, {
          x: this._ejectedPos.x,
          y: this._ejectedPos.y,
          z: this._ejectedPos.z,
          duration: totalDuration * 0.45,
          ease: 'back.out(1.4)'
        }, totalDuration * 0.58);
      }
    });
  }

  public async setInitialCover(url: string): Promise<void> {
    try {
      const texture = await this.loadTexture(url);
      this.applyCoverTexture(texture);
    } catch (err) {
      console.error('[CDCaseAnimator] Failed to set initial cover:', err);
    }
  }

  private _startIdleBreathing() {
    if (!this.cd || this._idleTween || this._isTransitioning) return;
    
    const baseY = this._ejectedPos.y;
    this._idleTween = gsap.to(this.cd.position, {
      y: baseY + 0.015,
      duration: 2.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });
  }

  private _stopIdleBreathing() {
    if (this._idleTween) {
      this._idleTween.kill();
      this._idleTween = null;
    }
  }

  public loadTexture(url: string): Promise<THREE.Texture> {
    if (this._textureCache.has(url)) {
      return Promise.resolve(this._textureCache.get(url)!);
    }
    return new Promise((resolve, reject) => {
      this._textureLoader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.flipY = false;
          // Rotate 180 degrees so cover is upright and readable
          tex.center.set(0.5, 0.5);
          tex.rotation = Math.PI;
          this._textureCache.set(url, tex);
          resolve(tex);
        },
        undefined,
        reject
      );
    });
  }

  public applyCoverTexture(texture: THREE.Texture) {
    // Traverse the entire scene hierarchy to reliably find the Cover material
    this.root.traverse((child: any) => {
      if (!child.isMesh) return;
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((mat: any) => {
        if (mat?.name === COVER_MATERIAL_NAME || mat?.name?.includes('Cover')) {
          if (mat.map && mat.map !== texture) {
            mat.map.dispose();
          }
          mat.map = texture;
          mat.needsUpdate = true;
        }
      });
    });
  }

  dispose() {
    gsap.ticker.remove(this._tickerCallback);
    if (this._idleTween) this._idleTween.kill();
    this._textureCache.forEach((tex) => tex.dispose());
    this._textureCache.clear();
  }
}
