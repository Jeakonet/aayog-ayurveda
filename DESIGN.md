# Design Brief — Aayog Ayurveda

## Direction
Ultra-premium Ayurvedic healthcare brand. Calm, trustworthy, healing sanctuary aesthetic. Refined minimalism with organic forms and nature-inspired elements. Every surface deliberately treated—no flat backgrounds.

## Tone
Natural healing, timeless luxury, wellness sanctuary, educational authority.

## Differentiation
Herbal green palette rooted in nature; warm serif typography (Fraunces display, Lora body) for premium editorial feel; floating leaf animations; soft shadows for depth; organic rounded sections; generous spacing throughout.

## Palette (OKLCH)

| Token | Role | Light | Dark |
|-------|------|-------|------|
| **Primary** | Herbal green, CTAs, active states | 32 17 142 | 65 14 140 |
| **Secondary** | Olive green, secondary actions | 54 12 120 | 45 8 125 |
| **Accent** | Warm sage highlights | 68 8 105 | 72 10 110 |
| **Background** | Cream canvas | 96.5 4 80 | 18 1 140 |
| **Foreground** | Text, primary contrast | 15 1 146 | 95 3 80 |
| **Card** | Light beige sections | 90 6 70 | 25 2 130 |
| **Muted** | Subtle layers, disabled | 85 3 80 | 35 2 140 |
| **Border** | Light dividers | 85 3 80 | 30 2 135 |

## Typography
- **Display**: Fraunces (serif, 400–900) — refined, editorial, premium
- **Body**: Lora (serif, 400–700) — warm, readable, trustworthy
- **Mono**: Geist Mono (400–500) — ingredient lists, code

## Shadows & Elevation
- **soft**: 0 1px 3px subtle blend
- **subtle**: 0 2px 8px + 0 1px 2px for card depth
- **elevated**: 0 8px 16px + 0 2px 4px for floating elements

## Structural Zones

| Zone | Treatment | Intent |
|------|-----------|--------|
| Header | Cream bg, soft border-bottom | Clean entry, breathing room |
| Hero | Gradient primary → secondary overlay, floating elements | Immersive, warm welcome |
| Content Sections | Alternating card/muted backgrounds, 16px radius | Rhythm, visual hierarchy |
| Cards | Light beige bg, subtle shadow, rounded | Elevation, product focus |
| Footer | Dark green (primary dark) + white text | Grounded, authority close |

## Component Patterns
- Cards: 16px radius, subtle shadow, hover lift (+4px elevation)
- Buttons: Primary green, accent sage highlight; rounded, smooth transitions
- Inputs: Light beige border, cream fill, focus ring in primary
- Sections: Max-width container, generous padding (3-4rem vertical)

## Spacing & Rhythm
- Base unit: 4px grid
- Generous: 3rem/4rem section padding, 2rem internal gaps
- Card gaps: 1.5rem–2rem between elements
- Mobile-first: 1.5rem padding scaling to 2rem+

## Motion & Animation
- Transitions: 350ms smooth cubic-bezier (spring-like ease)
- Float: Leaf elements 3s ease-in-out infinite
- Entrance: Fade + slide-up 500ms on scroll
- Hover: Scale + shadow elevation, no jarring movements

## Constraints & Anti-Patterns
- No harsh shadows or neon effects
- No oversaturated gradients; soft, natural blends only
- No flat backgrounds—every zone has subtle elevation
- No sans-serif except mono; serif drives premium feel
- Organic radius (16px base), no sharp corners
- No auto-play video; smooth scroll animations only

## Signature Detail
Floating herbal leaf elements throughout hero and sections—animated with gentle bobbing motion. Leaf SVGs layered with primary/secondary greens at varying opacity. Reinforces nature-inspired, calming brand promise.
