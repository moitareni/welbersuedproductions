# 🤖 AGENTS.md — Welber Sued Productions (Website Guide & Agent Directives)

> **Documentação Técnica & Diretrizes Operacionais para Agentes de IA e Desenvolvedores**  
> **Projeto:** Website Oficial — Welber Sued (Music Producer & Audio Engineer)  
> **Repositório:** `welber-sued-website`  
> **Versão da Arquitetura:** React 19 + Vite 6 + Tailwind CSS v4 + Three.js / R3F + GSAP 3.12 (ScrollSmoother)

---

## 1. Visão Geral & DNA do Projeto

Este projeto é a presença digital premium de **Welber Sued**, renomado Produtor Musical e Engenheiro de Áudio. O website foi concebido não como uma página estática comum, mas como uma **experiência imersiva, dark luxury e sensorial**, traduzindo a atmosfera acústica e visual de um estúdio de gravação de ponta.

### Pilares Fundamentais:
1. **Aparência Dark Luxury & Industrial Elegance:** Paleta baseada em tons profundos de ônix (`#0A090C`), contrastes cirúrgicos com Vermelho de Gravação (`#FF0000`) e tipografia platina (`#F0EDEE`).
2. **WebGL / 3D Hiper-Fluido (60 FPS):** Cenas 3D interativas em Three.js / React Three Fiber com modelos otimizados (mesa de som, amplificadores, CD player, microfones).
3. **Cinemática de Scroll Impecável:** GSAP com **ScrollSmoother** e **ScrollTrigger**, garantindo rolagem amanteigada sem quebras de `pin` ou microtravamentos.
4. **Experiência de Áudio Integrada:** Audio Player nativo com alternância de faixas, controle de stems/playback, renderização de forma de onda e sincronização de elementos audiovisuais (ex: rotação do elemento solar e animação do CD 3D).

---

## 2. Stack Tecnológica & Dependências

| Camada | Tecnologia | Versão | Função Principal |
| :--- | :--- | :--- | :--- |
| **Framework UI** | React | `^19.1.0` | Renderização declarativa e concorrência de UI |
| **Linguagem** | TypeScript | `^5.8.2` | Tipagem estrita em todo o código |
| **Bundler / Dev Server** | Vite | `^6.2.1` | HMR ultrarrápido e compilação ESM |
| **Estilização** | Tailwind CSS (v4) | `^4.3.3` | Utility-first via `@import "tailwindcss";` e `@theme` em `index.css` |
| **Processamento CSS** | `@tailwindcss/vite` + PostCSS | `^4.3.3` | Pipeline nativo sem configurações legadas redundantes |
| **Animações Web** | GSAP + ScrollTrigger + ScrollSmoother | `^3.12.7` | Animações de scroll, proxies de transformação e timelines |
| **3D Engine** | Three.js | `^0.178.0` | Core WebGL rendering |
| **React 3D** | `@react-three/fiber` | `^9.1.2` | Reconciliador React para Three.js |
| **3D Helpers** | `@react-three/drei` | `^10.0.8` | Componentes `View`, `Environment`, `useGLTF`, etc. |
| **Ícones** | Lucide React | `^1.16.0` | Iconografia leve e minimalista |
| **Utilitários CSS** | `clsx` + `tailwind-merge` | `^2.1.1` / `^3.0.2` | Fusão dinâmica e segura de classes Tailwind |

---

## 3. Estrutura de Diretórios

```text
├── .agents/
│   └── skills/
│       ├── 3dmodel-optimization/   # Pipeline gltf-transform para compressão de GLB
│       ├── gsap-animations/        # Boas práticas para GSAP e ScrollTrigger
│       ├── scroll-smoother-method/ # Padrões de migração segura para ScrollSmoother
│       └── three-design/           # Diretrizes de cena, R3F, iluminação e performance
├── assets/                         # Assets brutos de design e vetores
├── public/
│   ├── assets/
│   │   ├── 3d-model/scene.glb      # Modelo 3D da sala de estúdio otimizado
│   │   ├── CD/                     # Texturas e assets do CD 3D
│   │   ├── LOGO/                   # Identidade visual em vetor
│   │   └── PORTFOLIO/              # Capas de singles/álbuns e faixas em MP3
│   ├── fonts/                      # Fontes CyGrotesk e Geologica
│   └── noise.png                   # Textura de granulação analógica
├── src/
│   ├── App.tsx                     # Orquestrador central: ScrollSmoother, Canvas fixo e layout
│   ├── main.tsx                    # Ponto de entrada React 19
│   ├── index.css                   # Definição @theme, fontes, classes glass e animações
│   ├── context/
│   │   ├── AudioContext.tsx        # Engine de áudio global (HTML5 Audio + estados reativos)
│   │   └── SmoothScrollContext.tsx # Contexto auxiliar de rolagem suave
│   ├── data/
│   │   ├── tracks.ts               # Metadados de músicas, áudios, capas e durações
│   │   └── testimonials.ts         # Depoimentos e dados dos clientes
│   ├── utils/
│   │   └── gsapSetup.ts            # Registro único de plugins GSAP e scrollToTarget helper
│   ├── types/                      # Interfaces TypeScript compartilhadas
│   └── components/
│       ├── hero/                   # HeroSection: títulos, CTA inicial, transição de logo
│       ├── about/                  # AboutSection: bio, métricas, RecordingBadge
│       ├── portfolio/              # PortfolioSection: CDPlayer3D, audio waveforms, controles
│       ├── testimonials/           # TestimonialsSection: cards de depoimento e âncora 3D
│       ├── studio3d/               # StudioModel (3D Studio), StudioCanvas, View.Port
│       ├── navbar/                 # Header e navegação fixa com efeito blur
│       ├── conclusion/             # ContactModal, formulário e CTA final
│       ├── preloader/              # Preloader de inicialização e compilação de shaders
│       ├── icons/                  # Ícones customizados SVG (ex: LogoSpotify)
│       ├── shared/                 # Componentes reutilizáveis compartilhados
│       └── ui/                     # Botões animados, badges, cards de vidro
├── package.json                    # Scripts e dependências
├── tailwind.config.js              # Configuração Tailwind (compatibilidade)
├── tsconfig.json                   # Configurações do compilador TypeScript
└── vite.config.ts                  # Configurações do Vite (React plugin + Tailwind)
```

---

## 4. Regras Absolutas de Arquitetura & Implementação

### 4.1. ScrollSmoother & GSAP (Regras de Ouro)

O projeto utiliza o **GSAP ScrollSmoother** como fundação de movimento suave. Violar a estrutura do ScrollSmoother causa quebras catastróficas de layout e jitter:

1. **Estrutura DOM Imutável:**
   ```html
   <div id="smooth-wrapper">
     <div id="smooth-content">
       <!-- TODO O CONTEÚDO SCROLLÁVEL FICA AQUI -->
     </div>
   </div>
   ```
2. **Proibição de `position: fixed` dentro de `#smooth-content`:**  
   O ScrollSmoother aplica transformações 3D (`matrix3d` / `translateY`) no `#smooth-content`. Se um elemento tiver `position: fixed` dentro dele, o navegador tratará o fixed em relação ao `#smooth-content` e NÃO à viewport!
   * **Componentes que DEVEM ficar FORA do `#smooth-wrapper`:**
     - `<Navbar />` (Barra de navegação global fixa)
     - `<Canvas />` (Canvas Three.js WebGL global)
     - `<ContactModal />` (Modal de contato overlay)
     - `#logo-proxy` (Elemento proxy de interpolação do logo)
3. **Instância Única Global:**  
   O `ScrollSmoother.create()` é inicializado exclusivamente no `useEffect` raiz de [App.tsx](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/src/App.tsx). Nunca instancie outro smoother em componentes filhos.
4. **Ciclo de Vida Reativo (`isSmootherReady`):**  
   Seções que criam `ScrollTrigger` com `pin: true` (como `AboutSection` e `TestimonialsSection`) devem receber a prop `isReady={isSmootherReady}` e só construir suas timelines após o smoother estar ativado.
5. **Limpeza Obrigatória com `gsap.context()`:**  
   Todo componente com animações GSAP deve encapsular a criação em `gsap.context(() => { ... }, containerRef)` e invocar `ctx.revert()` na função de cleanup do `useEffect`.

---

### 4.2. Três Dimensões & WebGL (Three.js / React Three Fiber)

1. **Canvas Global Único via Drei `View` / `View.Port`:**  
   Existe apenas **um único `<Canvas>` WebGL** cobrindo a tela toda com `position: fixed; pointer-events: none; z-index: 10`.  
   Para renderizar elementos 3D em seções específicas da página (como a sala de estúdio nos depoimentos), utilize o padrão `<View>` do `@react-three/drei`. Isso evita criar múltiplos contextos WebGL (o que estoura a VRAM e faz o navegador perder o contexto).
2. **Pré-Carregamento e Aquecimento de Shaders (Shader Warm-up):**  
   - O modelo da sala de estúdio é pré-carregado via `useGLTF.preload('/assets/3d-model/scene.glb')`.
   - O `<Canvas>` executa `<Environment preset="studio" />` silenciosamente dentro de um `<Suspense>` no background para compilar o PMREM e o cache de texturas do HDRI, prevenindo stutters no primeiro scroll.
3. **Controle de Performance (Trava de 60 FPS):**  
   - Desative passes de sombra desnecessários (`castShadow = false` nas luzes secundárias).
   - Use `dpr={[1, 2]}` no Canvas para limitar o consumo em telas Retina 3x+.
   - Modificações de posição/rotação durante o scroll devem ocorrer dentro do hook `useFrame` via interpolação (`lerp`) ou mutações diretas no `groupRef.current.position`/`rotation`, **nunca** através de `useState` do React!
4. **Pipeline de Otimização de Modelos:**  
   Consulte a skill especializada [3dmodel-optimization](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/.agents/skills/3dmodel-optimization/SKILL.md) antes de adicionar ou modificar assets 3D:
   - Formato estrito: `.glb`
   - Texturas: Power of Two (máximo 1024x1024 ou 2048x2048), comprimidas em WebP/KTX2
   - Simplificação de malha: Draco / Meshopt

---

### 4.3. Design System & CSS Tokens (Tailwind v4)

O arquivo [index.css](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/src/index.css) é a fonte da verdade para o design system.

#### Paleta de Cores `@theme`:
- **Onyx (Fundo & Superfícies Dark):**
  - `--color-onyx`: `#0A090C` (fundo principal do body)
  - `--color-onyx-300`: `#141316`
  - `--color-onyx-400`: `#0F0E12`
  - `--color-onyx-600`: `#070608`
- **Brand Red (Destaque & Identidade de Gravação):**
  - `--color-brand-red`: `#FF0000` (LED REC, seleções de texto, botões de ação)
  - `--color-brand-red-bright`: `#FF2222`
  - `--color-brand-red-dark`: `#CC0000`
- **Platinum (Tipografia & Contrastes Altos):**
  - `--color-platinum`: `#F0EDEE` (títulos e textos de alta legibilidade)
  - `--color-platinum-muted`: `rgba(240, 237, 238, 0.6)` (subtítulos e metadados)

#### Tipografia:
- **`CyGrotesk-GrandDark` (`font-brand-title`):**  
  Usada em manchetes monumentais, logos e grandes chamadas. Sempre em maiúsculas (`uppercase`), peso 900, `tracking-[-0.02em]`.
- **`Geologica` (`font-geologica`):**  
  Tipografia variável para leitura de corpo, rótulos técnicos e interface. Classes utilitárias: `.text-geologica-body`, `.text-geologica-small`, `.text-geologica-thin`.

#### Efeitos de Vidro e Acabamento (Glassmorphism):
Utilize as classes utilitárias já calibradas para volumetria, refração e desfoque:
- `.glass-element`: Efeito de vidro padrão com borda iluminada a -45°.
- `.glass-player`: Vidro jateado leitoso com `backdrop-filter: blur(12px) saturate(180%)` para o player de áudio.
- `.glass-card`: Vidro escuro translúcido para os cards de depoimentos.
- `.glass-track-card` e `.glass-track-card-active`: Estilização das faixas da tracklist do portfólio.
- `.rec-led`: LED vermelho piscante abrupto (`steps(1)` sem fade), simulando equipamento analógico em modo gravação.
- `.noise`: Camada analógica fixa de ruído granulado para remover bandas de cor em gradientes escuros.

---

### 4.4. Audio Engine & Sincronização

Gerenciado em [src/context/AudioContext.tsx](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/src/context/AudioContext.tsx):
- O hook `useAudio()` expõe o estado de reprodução (`isPlaying`), faixa ativa (`currentTrack`), controles (`togglePlay`, `playTrack`, `nextTrack`, `prevTrack`, `seek`, `setVolume`) e tempos (`currentTime`, `duration`).
- O player de CD 3D em [CDPlayer3D.tsx](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/src/components/portfolio/CDPlayer3D.tsx) escuta o estado `isPlaying` para animar a rotação do disco e a física de ejeção/troca de mídia.
- Sincronização de background: o gráfico solar de fundo (`#portfolio img`) reage ao estado do player girando continuamente enquanto a música toca.

---

## 5. Fluxo de Trabalho & Comandos de Execução

Ao executar comandos no terminal deste projeto (Windows PowerShell), siga as diretrizes abaixo:

```bash
# 1. Iniciar servidor de desenvolvimento (Vite)
npm run dev

# 2. Validação de tipagem e build de produção
npm run build

# 3. Pré-visualização do bundle gerado em dist/
npm run preview
```

### Regras para Agentes ao Modificar Código:
1. **Nunca quebre o build do TypeScript:** Antes de concluir qualquer tarefa complexa, rode mentalmente ou verifique se as interfaces em `src/types/` e as importações respeitam o TypeScript estrito.
2. **Preserve Comentários Técnicos:** Os arquivos possuem anotações essenciais sobre cálculos matemáticos de animação e offsets de ScrollTrigger (ex: cálculos de bounding rect no logo proxy em `App.tsx`). **Não remova esses comentários.**
3. **Não instale pacotes sem necessidade:** O projeto já possui a tríade de ouro para animação e WebGL (GSAP + Three + R3F + Drei + Tailwind). Evite bibliotecas redundantes de animação (ex: Framer Motion) para prevenir conflitos de render loop.
4. **Verificação de Responsividade:** Qualquer alteração visual em seções como `HeroSection`, `PortfolioSection` e `TestimonialsSection` deve ser testada e adaptada tanto para Mobile (`< 768px`) quanto para Desktop widescreen.

---

## 6. Mapa de Skills do Projeto (`.agents/skills/`)

Ao lidar com tarefas especializadas, ative e consulte as skills dedicadas no diretório `.agents/skills/`:

| Skill | Localização | Quando Utilizar |
| :--- | :--- | :--- |
| **3D Model Optimization** | [.agents/skills/3dmodel-optimization/SKILL.md](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/.agents/skills/3dmodel-optimization/SKILL.md) | Otimizar novos modelos 3D, converter FBX/OBJ para GLB, aplicar compressão Draco/Meshopt ou redimensionar texturas para Power of Two. |
| **GSAP Animations** | [.agents/skills/gsap-animations/SKILL.md](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/.agents/skills/gsap-animations/SKILL.md) | Criar timelines complexas, efeitos de texto com split-text, animações baseadas em scroll e gerenciamento de performance de tweens. |
| **ScrollSmoother Method** | [.agents/skills/scroll-smoother-method/SKILL.md](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/.agents/skills/scroll-smoother-method/SKILL.md) | Resolver problemas de layout com seções fixadas (`pin: true`), prever saltos no scroll e coordenar refreshes de triggers virtuais. |
| **Three Design** | [.agents/skills/three-design/SKILL.md](file:///c:/Users/Reni/Documents/ELEMENTARE/ELEMENTARE%20TRABALHOS/WELBER%20SUED/WEBSITE/.agents/skills/three-design/SKILL.md) | Padrões de iluminação cênica, shaders, renderização não-fotorrealista ou PBR, post-processing e integração R3F. |

---

## 7. Filosofia de Design: "Aesthetic Excellence"

> "Se a interface parecer básica, comum ou corporativa genérica, ela falhou."

Toda contribuição de código para este projeto deve manter:
- Microinterações refinadas (efeitos de hover que reagem à física, estados ativos evidentes, transições em curvas cúbicas suaves).
- Iluminação dramática com glows radiais em vermelho sutil (`rgba(255, 0, 0, 0.08)` a `0.15`).
- Texturas analógicas palpáveis que remetam a knobs, consoles SSL, fitas magnéticas e monitores de estúdio.
- Desempenho liso e contínuo, transmitindo autoridade e maestria no universo da produção musical de alta performance.
