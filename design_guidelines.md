# Design Guidelines: Interactive Disaster Prevention Budget Map

## Design Approach

**Selected System**: Material Design with data visualization focus
**Rationale**: Educational tools require clear information hierarchy, strong visual feedback for interactions, and accessible controls. Material Design excels at presenting data-rich interfaces with intuitive interactions.

**Key Principles**:
- Data transparency: Users see immediate visual feedback for their choices
- Educational clarity: Information presented without cognitive overload
- Purposeful interaction: Every click/input shows meaningful results

## Typography

**Font Family**: Roboto (via Google Fonts CDN)
- Headers: Roboto Medium (500) 
- Body: Roboto Regular (400)
- Data/Numbers: Roboto Mono Regular (400)

**Scale**:
- Page Title: text-4xl (36px) 
- Section Headers: text-2xl (24px)
- Location Display: text-xl (20px)
- Budget Labels: text-base (16px)
- Map Tooltips: text-sm (14px)
- Helper Text: text-xs (12px)

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12
- Component padding: p-4, p-6, p-8
- Section gaps: gap-6, gap-8
- Element margins: m-2, m-4, mb-8

**Grid Structure**:
- Desktop: Two-column layout (70/30 split - map/controls)
- Tablet: Single column with map above, controls below
- Mobile: Stacked vertical layout

**Container**: max-w-7xl, centered with px-4 responsive padding

## Core Components

### Interactive Map Container
- Full-width responsive container with aspect ratio preservation
- Minimum height: min-h-[500px] on desktop, min-h-[400px] on mobile
- Rounded corners: rounded-lg
- Shadow elevation for depth: shadow-lg
- Map library: Use Leaflet.js via CDN for interactive world map

### Location Selection Panel
- Positioned as overlay on desktop (top-right of map), separate panel on mobile
- Backdrop blur effect: backdrop-blur-md
- Padding: p-6
- Rounded: rounded-xl
- Display: Selected country name (text-xl), continent (text-sm), coordinates (text-xs in Roboto Mono)

### Budget Allocation Interface
- Slider component with visible track and handle
- Min/max labels positioned at slider ends
- Current value display: Large numerical indicator (text-3xl in Roboto Mono) with currency formatting
- Preset buttons: Grid of 3-4 quick-select budget tiers
- Spacing between elements: gap-4

### Summary Dashboard
- Cards layout showing:
  - Selected location (with small flag icon from Heroicons)
  - Allocated budget (prominent number display)
  - Comparative data: Average spending in region (text-sm)
  - Impact projection (simple bar visualization)
- Card padding: p-6, gaps between cards: gap-4

### Information Tooltips
- Hover states on map regions showing country names
- Click states displaying basic disaster statistics
- Icon: Information circle from Heroicons
- Positioning: Absolute, following cursor on hover

## Navigation & Header

- Minimal top bar: h-16
- Logo/Title on left
- Info button on right opening educational modal
- Sticky positioning: sticky top-0 with backdrop blur

## Component Specifications

**Buttons**:
- Primary: Large touch-friendly (min-h-[44px]), rounded-lg, font-medium
- Secondary: Outlined variant with same sizing
- Icon buttons: w-10 h-10, rounded-full for map controls

**Form Controls**:
- Slider: Custom styled with prominent handle (w-5 h-5), track height: h-2
- Input fields (if needed): h-12, rounded-md, consistent padding: px-4
- Labels: font-medium, mb-2 spacing

**Cards**:
- Rounded: rounded-xl
- Shadow: shadow-md
- Padding: p-6
- Borders: Subtle 1px outline for definition

## Mobile Adaptations

- Map: Full-width with controls in drawer/bottom sheet
- Budget slider: Increase touch target size to min 48px
- Summary cards: Stack vertically with gap-6
- Font sizes: Reduce by one step (text-4xl → text-3xl, etc.)

## Images

**No Hero Image**: The interactive map serves as the primary visual element

**Supporting Graphics**:
- Small illustrative icons for disaster types (earthquake, flood, hurricane) - use Heroicons "fire", "cloud", "lightning-bolt" as placeholders
- Flag icons for selected countries (use emoji or icon font)
- Optional: Small educational diagrams in info modal explaining budget impacts

## Accessibility

- Map keyboard navigation: Arrow keys to pan, Enter to select
- Screen reader announcements for location changes and budget updates
- Focus indicators: 2px outline with 2px offset
- ARIA labels on all interactive map elements
- Color-independent indicators (patterns/icons, not just color coding)

## Animation Guidelines

**Use sparingly**:
- Map zoom transitions: Smooth 300ms ease
- Panel slide-ins: 200ms ease-out
- Number counter animation when budget changes: 400ms
- NO scroll-triggered animations
- NO decorative parallax effects