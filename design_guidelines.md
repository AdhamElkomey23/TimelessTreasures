# Luxury Watch Shop Homepage - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from luxury brands like Rolex, Patek Philippe, and high-end jewelry retailers. The design embodies precision, heritage, and exclusivity through refined aesthetics and deliberate pacing.

## Core Design Principles
- **Precision Engineering**: Every element positioned with watchmaker-level accuracy
- **Breathing Room**: Generous whitespace to let pieces shine
- **Controlled Luxury**: Slow, confident pacing without urgency or clutter
- **Tactile Translation**: Digital experience that evokes physical craftsmanship

---

## Typography System

**Headings (Heritage & Craft)**
- Primary: Elegant serif font (Playfair Display or Cormorant Garamond)
- H1: 4xl-6xl, regular weight, wide letter-spacing (tracking-wide)
- H2: 3xl-4xl, regular weight
- H3: 2xl-3xl, medium weight

**Body Text (Precision & Clarity)**
- Primary: Geometric sans-serif (Inter, Montserrat, or DM Sans)
- Body: base-lg, regular weight, relaxed line-height
- Captions: sm-base, light weight

**Spacing Rhythm**
- Generous letter-spacing on headlines: tracking-wide to tracking-widest
- Ample line-height on body text: leading-relaxed to leading-loose

---

## Layout System

**Spacing Primitives**
- Use Tailwind units: 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section padding: py-20 to py-32 on desktop, py-12 to py-16 on mobile
- Component spacing: gap-8 to gap-16 for grids
- Container max-widths: max-w-7xl for sections, max-w-prose for text

**Grid Philosophy**
- Desktop: 2-3 column layouts for collections
- Asymmetric layouts for visual interest
- Single column for storytelling sections

---

## Homepage Structure & Sections

### 1. Hero Section (Interactive 3D Watch)
- Full viewport height (h-screen) with centered 3D watch model
- Three.js interactive rotating watch with dramatic lighting
- Minimal text overlay: Brand name + tagline positioned elegantly
- Subtle scroll indicator at bottom
- Button with blurred background: "Explore Collections"

### 2. Featured Collections Grid
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Large product imagery with hover reveal animations
- Each card includes: watch name, collection name, key complication
- Slow fade-in on hover showing "View Collection" CTA
- Section heading with generous top spacing (mt-32)

### 3. Craftsmanship & Heritage Section
- Full-width cinematic layout
- Split layout: Left side - macro photography carousel of movements/details
- Right side: Heading, heritage story paragraph, key statistics (years in business, master watchmakers, etc.)
- Technical specifications presented in elegant, minimal tables
- "Discover Our Story" CTA button

### 4. Signature Movement Showcase
- Centered section highlighting watch mechanisms
- Large macro image of watch movement with technical callouts
- Grid of 4 key features with icons and brief descriptions
- Materials breakdown (904L steel, sapphire crystal, etc.)

### 5. Collector's Corner Preview
- Dark, intimate section design
- 2-column layout: Featured limited edition watch + exclusive collection highlights
- Edition numbering displayed prominently
- "Curator's Note" styled as elegant quotation
- "Book Private Viewing" CTA button with blurred background

### 6. Digital Concierge Section
- Centered, service-focused layout
- Three service pillars in horizontal row:
  - Private Viewing Appointments
  - Expert Consultation
  - Authentication & Valuation
- Each pillar has icon, heading, brief description
- Primary CTA: "Schedule Your Appointment"

### 7. Boutique Locator
- Elegant map integration or stylized location cards
- Featured flagship store with address, hours, contact
- "Find Your Nearest Boutique" search feature
- Appointment booking integration

### 8. Footer
- Multi-column layout: Collections, Services, About, Contact
- Newsletter signup with refined input styling
- Social media icons (minimal, icon-only)
- Certificate badges and trust indicators
- Copyright and legal links

---

## Component Library

**Buttons**
- Primary: Outlined style with backdrop blur when on images, px-8 py-3, tracking-wide uppercase text
- Secondary: Ghost style with subtle border
- All buttons: Smooth transitions, no aggressive hover states

**Product Cards**
- Aspect ratio 3:4 for watch imagery
- Hover state: Gentle scale (scale-105) with smooth transition
- Text overlay appears on hover with backdrop blur

**Interactive 3D Model**
- Canvas centered in hero section
- Mouse/touch drag rotation
- Smooth damping for natural feel
- Metallic PBR materials with dramatic three-point lighting

**Image Galleries**
- Macro photography showcasing details
- Smooth carousel transitions
- Fullscreen modal capability for closer inspection

---

## Animation Principles

**Timing**
- Use slow, controlled durations: 400-800ms
- Easing: ease-in-out or custom cubic-bezier for smoothness

**Effects**
- Fade-ins on scroll (opacity transitions)
- Gentle parallax on hero elements (subtle depth)
- Hover reveals: scale and opacity changes only
- Watch dial hands: subtle rotation animations
- NO playful bounces or aggressive movements

---

## Images Strategy

**Hero Section**: 
- 3D model renders the watch (no static hero image)
- Dark atmospheric background with subtle gradient

**Product Photography**:
- High-resolution macro shots of watch faces, movements, and details
- Dramatic chiaroscuro lighting emphasizing textures
- Images of brushed metal, sapphire glass, leather straps
- Artisan workshop photography for heritage sections

**Placement**:
- Featured Collections: 6-9 product images
- Craftsmanship Section: 3-4 macro movement images
- Signature Movement: 1 large centerpiece image + detail shots
- Collector's Corner: 2-3 exclusive piece images

---

## Responsive Behavior

**Desktop (lg+)**: Multi-column grids, full immersive experience
**Tablet (md)**: 2-column maximum, maintained luxury spacing
**Mobile**: Single column, generous vertical rhythm, touch-optimized 3D interaction

**Viewport Strategy**: 
- Hero: Full viewport (100vh) for impact
- Content sections: Natural height with py-20/py-32 spacing
- No forced viewport heights on content sections

---

## Accessibility & Refinement

- High contrast ratios maintained throughout
- Focus states subtle but clear
- Keyboard navigation for 3D model (arrow keys)
- ARIA labels for interactive elements
- Touch targets minimum 44px for mobile