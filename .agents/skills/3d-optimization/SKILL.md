---
name: optimizing-3d-models-for-web
description: Converts and optimizes 3D models (FBX, OBJ, DAE, glTF) into web-ready GLB files for smooth WebGL/WebGPU rendering. Applies geometry decimation, Draco/Meshopt compression, texture resizing and WebP/KTX2 conversion, and draw-call reduction. Use when the user wants to prepare, compress, shrink, or optimize a 3D model/asset for the web, mentions glTF/GLB/FBX/OBJ conversion, Three.js/React Three Fiber asset loading, WebGL or WebGPU performance issues with 3D scenes, low FPS from heavy models, or reducing polygon count/texture size/file size of a 3D asset.
---

# Otimização de modelos 3D para web

Pipeline determinístico para transformar modelos 3D pesados (esculpidos, escaneados ou exportados de DCCs) em arquivos GLB leves e prontos para renderização fluida no navegador (meta: 60 FPS, baixo uso de VRAM, carregamento rápido).

## Pipeline resumido

1. **Converter para GLB.** Se o arquivo fonte não for `.glb`/`.gltf`, primeiro converta para glTF (a maioria dos DCCs exporta glTF nativamente; senão use um conversor intermediário para o formato de origem antes de rodar o script).
2. **Limpar e simplificar a geometria.** Solde vértices duplicados (`weld`), remova dados não usados (`prune`, `dedup`) e reduza a contagem de triângulos (target: menos de 100k triângulos para a cena inteira, quando possível).
3. **Comprimir a geometria** — escolha o algoritmo conforme a tabela abaixo.
4. **Otimizar texturas** — redimensionar para potência de 2, converter formato, aplicar bake de luz se fizer sentido.
5. **Reduzir draw calls** — fundir malhas que compartilham material; usar instanciamento para geometria repetida.

Rode `scripts/optimize_model.js` para executar os passos 2–4 automaticamente (ver "Script pronto" abaixo). Os passos 1 e 5 costumam exigir decisões de contexto (qual conversor usar, quais malhas realmente compartilham material) — trate-os manualmente ou com ajuste de código conforme a cena.

## Decisão: Draco vs. Meshopt

| Situação do modelo | Use | Por quê |
|---|---|---|
| Modelo estático, sem animação/morph targets | **Draco** | Maior taxa de compressão (tipicamente 80–90%), ideal quando o arquivo só precisa ser pequeno em disco |
| Modelo com animações (skinning) ou morph targets | **Meshopt** | Arquivo final um pouco maior, mas decodifica direto na GPU — evita picos de CPU no carregamento de cenas animadas |

Nunca aplique os dois na mesma malha; escolha um por modelo (ou por malha, se a cena mistura estáticos e animados).

## Otimização de texturas (maior gargalo — ~80% do peso do arquivo)

- Redimensione para dimensões "power of two" (512, 1024, 2048). Trate 2048×2048 como teto — force downscale de qualquer textura 4K.
- Combine texturas menores em um atlas quando o modelo tiver muitos materiais pequenos.
- Se a cena não precisa de iluminação dinâmica, faça bake de luz/sombra/AO direto na textura base e troque o material para unlit (`MeshBasicMaterial` ou a extensão `KHR_materials_unlit` no glTF) — isso remove cálculo de iluminação por polígono no navegador.
- Formato de saída padrão: **WebP** (boa compressão, compatibilidade ampla). Para modelos hiper-realistas onde VRAM é o gargalo (não peso em disco), use **KTX2/Basis Universal** em vez de WebP — KTX2 vai comprimido direto para a VRAM, enquanto WebP/JPG são descomprimidos pela CPU para a RAM antes do upload.

## Draw calls e estrutura de cena

Cada material ou geometria separada gera um draw call; acima de 100–200 draw calls o framerate cai. Funda (merge) todas as malhas que compartilham exatamente o mesmo material. Para elementos repetidos (parafusos, folhas, tijolos), use `InstancedMesh` em vez de duplicar geometria.

## Script pronto (recomendado)

Não gere o código de otimização do zero — execute o script bundlado, que já implementa o pipeline completo via `gltf-transform`:

```bash
node scripts/optimize_model.js <entrada.gltf|.glb> <saida.glb>
```

O script aplica, nesta ordem: `prune` → `weld` → `dedup` → `resample` (animações) → `simplify` (decimation via Meshopt, ratio 0.5, error 0.01) → `textureCompress` (WebP, 1024×1024, quality 75) → `draco` (edgebreaker, quantizePosition 14).

**Antes de rodar**, ajuste os parâmetros no topo do script conforme o modelo (ver comentários no arquivo):
- Se o modelo tem animações/morph targets, troque `draco(...)` pela compressão Meshopt equivalente (ver comentário `// ANIMADO:` no script).
- Se a cena precisa manter mais detalhe, aumente `ratio` em `simplify` (mais próximo de 1.0 = menos redução) ou aumente a resolução em `textureCompress`.
- Se VRAM é o gargalo (não tamanho em disco), troque `targetFormat: 'webp'` por uma etapa KTX2/Basis (requer `toktx` ou o pacote `@gltf-transform/cli` com suporte a KTX2 instalado à parte).

### Alternativa via CLI (sem escrever código)

Para uma otimização rápida sem tocar em JavaScript:

```bash
npx @gltf-transform/cli optimize entrada.gltf saida.glb \
  --texture-resize 1024 \
  --texture-compress webp \
  --compress draco
```

Troque `--compress draco` por `--compress meshopt` se o modelo tiver animações.

## Dependências

O script usa Node.js e requer:

```bash
npm install @gltf-transform/core @gltf-transform/functions @gltf-transform/extensions draco3dgltf meshoptimizer sharp
```

Verifique se essas dependências podem ser instaladas no ambiente de execução atual antes de rodar o script.

## Integração no frontend (Three.js / React Three Fiber)

Depois de gerar o `.glb` otimizado, o código cliente precisa instanciar os decodificadores correspondentes e apontar para os web workers de decodificação:

- Se comprimiu com Draco: configure `DRACOLoader` com o caminho dos decoders (`draco/` — geralmente servidos via CDN ou copiados de `node_modules/three/examples/jsm/libs/draco/`).
- Se comprimiu com Meshopt: configure `MeshoptDecoder` do pacote `meshoptimizer`.
- Se converteu texturas para KTX2: configure `KTX2Loader` apontando para os transcoders (`basis/`).

Sem esse passo, o navegador não conseguirá decodificar o arquivo `.glb` gerado.
