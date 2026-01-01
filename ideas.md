# Design Brainstorming for Dr. Xiangyu Zhang's Academic Website

## Context
Creating a professional academic website for Dr. Xiangyu Zhang from City University of Hong Kong, specializing in droplet-bubble two-phase flow research. The site needs to convey scientific authority while remaining accessible and visually engaging.

---

<response>
<text>
## Approach 1: Scientific Minimalism with Fluid Dynamics

**Design Movement**: Swiss Modernism meets Scientific Visualization

**Core Principles**:
- Precision and clarity through strict grid systems and mathematical proportions
- Visual hierarchy derived from scientific paper layouts
- Asymmetric balance inspired by flow field diagrams
- Restrained color palette with strategic use of flow visualization colors (cyan, magenta, yellow gradients)

**Color Philosophy**: 
Primary palette draws from computational fluid dynamics visualizations—deep navy (#0A1628) as base, with accent gradients of cyan (#00D9FF) to blue (#0066FF) representing pressure fields. Warm accents (amber #FF6B35) for call-to-action elements, mimicking temperature gradients in thermal flow simulations.

**Layout Paradigm**: 
Asymmetric column-based layout with a persistent left-aligned vertical navigation spine (20% width). Content flows in a 60-20 split for main/sidebar, breaking the grid intentionally at section transitions to create visual rhythm. Hero section uses diagonal flow lines as decorative elements.

**Signature Elements**:
- Animated particle system background (subtle floating dots following Brownian motion)
- Diagonal section dividers inspired by streamlines
- Data visualization cards with subtle gradient borders

**Interaction Philosophy**: 
Smooth, physics-based animations—elements respond with momentum and easing curves that mirror fluid behavior. Hover states reveal additional information through smooth opacity transitions and subtle scale transforms.

**Animation**:
- Page transitions: Fade with slight vertical translation (20px)
- Card hovers: Lift effect with shadow depth increase (0.2s cubic-bezier)
- Section reveals: Staggered fade-in with 100ms delays between elements
- Background particles: Continuous slow drift with occasional turbulent bursts

**Typography System**:
- Display: Space Grotesk (700) for headings—geometric precision
- Body: IBM Plex Sans (400, 500) for readability with technical character
- Accent: JetBrains Mono (500) for technical terms and equations
- Scale: 1.25 ratio (16px base, 20px, 25px, 31px, 39px, 49px)
</text>
<probability>0.07</probability>
</response>

<response>
<text>
## Approach 2: Academic Brutalism with Experimental Edge

**Design Movement**: Neo-Brutalism with Academic Rigor

**Core Principles**:
- Raw, honest presentation of information without decorative excess
- Bold typography as structural element
- High contrast and stark color blocking
- Intentional "roughness" through visible grid lines and borders

**Color Philosophy**:
Monochromatic foundation with strategic color explosions. Base of stark white (#FFFFFF) and deep charcoal (#1A1A1A), punctuated by vibrant research imagery. Accent color: electric lime (#CCFF00) for interactive elements, creating jarring but memorable contrast that demands attention.

**Layout Paradigm**:
Modular grid system with visible borders and thick dividing lines (3px solid). Content organized in distinct rectangular blocks that occasionally overlap or break containment. Hero section uses full-bleed imagery with overlaid text in contrasting boxes. Sections stack vertically with alternating full-width and contained layouts.

**Signature Elements**:
- Thick border frames (4-6px) around major content blocks
- Overlapping layered cards with visible drop shadows
- Brutalist navigation with chunky buttons and sharp corners
- Raw, unprocessed research images at large scale

**Interaction Philosophy**:
Immediate, snappy responses with no easing—instant state changes that feel deliberate and confident. Clicks produce subtle shake or bounce effects. Scrolling triggers abrupt section transitions rather than smooth parallax.

**Animation**:
- No easing curves—linear transitions only (0.15s)
- Hover: Instant background color swap with 2px border growth
- Section entry: Hard cuts with optional slide-in from edges
- Button press: Brief scale down (0.95) then snap back

**Typography System**:
- Display: Archivo Black (900) for maximum impact headings
- Body: Work Sans (400, 600) for clean, geometric readability
- Technical: Roboto Mono (500) for code and data
- Scale: 1.333 ratio (18px base, 24px, 32px, 43px, 57px, 76px)
</text>
<probability>0.09</probability>
</response>

<response>
<text>
## Approach 3: Liquid Modernism with Organic Flow

**Design Movement**: Organic Modernism with Fluid Aesthetics

**Core Principles**:
- Curved, flowing shapes that echo liquid dynamics
- Soft gradients and blurred boundaries between sections
- Organic spacing that breathes and adapts
- Visual metaphors drawn directly from droplet and bubble behavior

**Color Philosophy**:
Aquatic gradient system inspired by water refraction and bubble iridescence. Primary gradient flows from deep ocean blue (#0F2C59) through turquoise (#2E8B99) to seafoam (#7FD8BE). Neutral tones use warm grays (#F5F5F0) to soften the digital feel. Accent: coral pink (#FF6B9D) for energy and contrast.

**Layout Paradigm**:
Flowing, non-rectangular content containers with border-radius values ranging from 24px to 80px. Sections use organic blob shapes created with CSS clip-path. Content follows a meandering path down the page rather than strict vertical stacking. Hero section features a large curved shape that bleeds off-screen.

**Signature Elements**:
- Blob-shaped section backgrounds with subtle gradients
- Floating card elements with soft shadows and rounded corners
- Animated liquid gradient backgrounds (slow color shifts)
- Bubble-inspired decorative circles with gradient fills and blur effects

**Interaction Philosophy**:
Fluid, elastic animations that feel responsive and alive. Elements respond with gentle bounces and smooth momentum. Hover states create ripple effects or subtle morphing. Scrolling triggers smooth parallax with multiple depth layers.

**Animation**:
- Easing: cubic-bezier(0.34, 1.56, 0.64, 1) for elastic feel
- Hover: Gentle lift (8px) with shadow bloom (0.3s)
- Section reveals: Fade + scale from 0.95 to 1.0 with stagger
- Background: Slow gradient animation (15s loop)
- Decorative blobs: Continuous subtle morphing and floating

**Typography System**:
- Display: Outfit (600, 700) for modern, rounded headers
- Body: Inter (400, 500) with increased line-height (1.7) for comfort
- Technical: Fira Code (400) for equations and technical content
- Scale: 1.2 ratio (17px base, 20px, 24px, 29px, 35px, 42px)
</text>
<probability>0.08</probability>
</response>

---

## Selected Approach: **Approach 1 - Scientific Minimalism with Fluid Dynamics**

This approach best balances academic professionalism with visual interest. The connection to flow visualization creates a cohesive theme that reinforces Dr. Zhang's research focus while maintaining the clarity and authority expected of an academic portfolio.
