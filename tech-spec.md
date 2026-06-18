# Tech Spec — AffordableHousing.com

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19.0.0 | UI framework |
| react-dom | ^19.0.0 | React DOM renderer |
| tailwindcss | ^4.0.0 | Utility-first CSS |
| @tailwindcss/vite | ^4.0.0 | Tailwind Vite integration |
| lucide-react | ^0.460.0 | Icon library (search, chevron, arrow, social) |
| vite | ^6.0.0 | Build tool |
| @vitejs/plugin-react | ^4.0.0 | React Vite plugin |
| typescript | ^5.6.0 | Type safety |
| @types/react | ^19.0.0 | React type definitions |
| @types/react-dom | ^19.0.0 | React DOM type definitions |

**Not needed:** No shadcn/ui (simple custom components), no GSAP/Framer (all animations are CSS transitions + IntersectionObserver), no form library (single search input), no router (single page).

---

## Component Inventory

### Layout Components

| Component | Source | Notes |
|-----------|--------|-------|
| Header | Custom | Sticky nav with scroll-triggered background/shadow transition |
| Footer | Custom | Two-part footer: brand bar (blue) + links (dark gray) |

### Section Components

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Background image + house cutout overlay + search bar |
| TrustStatementSection | Custom | Centered text with highlighted phrase |
| GetToKnowSection | Custom | 3-column image cards with gradient overlay |
| Section8Section | Custom | 3-column shadow cards with icons + buttons |
| ExploreMoreSection | Custom | 2-column city link cards with expandable lists |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| Logo | Custom (SVG) | Header, FooterBrandBar — accepts color prop (blue/white) |
| ScrollReveal | Custom hook | Wraps all section content — IntersectionObserver-based fade+slide |
| ScrollToTop | Custom | Fixed-position button, appears after scroll threshold |

### Hooks

| Hook | Purpose |
|------|---------|
| useScrollPosition | Returns current scroll Y, consumed by Header and ScrollToTop |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Hero content entrance | CSS keyframes | Fade + translateY, triggered by page load with delay | Low |
| Header sticky transition | CSS transition | Toggle class based on scroll threshold (useScrollPosition) | Low |
| Section scroll reveals | IntersectionObserver + CSS | ScrollReveal component: observer adds class, CSS handles fade+translateY. Stagger via transition-delay | Low |
| Show More expand | CSS transition | Animate max-height from fixed value to large value; chevron rotate via transform | Low |
| Button hover effects | CSS transition | Tailwind transition classes on background-color and text-decoration | Low |
| Scroll-to-top appear/disappear | CSS transition | Opacity toggle based on scroll threshold | Low |
| Smooth scroll | Native CSS | `scroll-behavior: smooth` on html element | Low |
| Dropdown menus | None (instant) | Conditional render on hover, no animation per accessibility spec | Low |

**All animations are CSS-based.** No JS animation library needed — every effect maps cleanly to CSS transitions or keyframes.

---

## State & Logic

### useScrollPosition Hook

Custom hook using `window.addEventListener('scroll')` with throttled callback (RAF or 16ms). Returns numeric scroll Y position. Consumed by:
- **Header**: applies sticky white background + shadow when `scrollY > heroHeight`
- **ScrollToTop**: toggles visibility when `scrollY > 200`

### Show More / Show Less Logic

Local `useState<boolean>` per card in ExploreMoreSection. Toggles between showing 3 links and full list. CSS handles the height animation via `max-height` transition.

---

## Other Key Decisions

### Font Loading
Inter loaded via Google Fonts `<link>` in index.html (weights 400, 500, 600, 700). Configured in Tailwind theme.

### Hero House Cutout
Implemented as an absolutely-positioned container with a CSS mask or clip-path in the shape of a house outline. The SVG house shape is used as a mask to reveal the background image through the house silhouette. On the left 40% of the hero, a white overlay covers everything except the house-shaped cutout.

### Section 8 Icons
The three icons (Section 8 house, Agency building, RevoList wordmark) are simple enough to implement as inline SVGs or styled HTML/CSS elements. No external image assets needed.

### Responsive Strategy
Mobile-first Tailwind approach. Single-column stacking below 768px. Navigation collapses to a mobile menu (hamburger) on small screens.
