# Synod Design System

## Brand: Awais Codex

### Design Philosophy

**Synod** is a world-class autonomous AI agent dashboard built for the brand "Awais Codex". The design emphasizes a high-tech, minimal yet powerful aesthetic with prominent neon accents. The visual language combines glassmorphism, soft glow effects, and clean typography to create a futuristic control panel for autonomous AI agents.

### Color Palette

All colors use OKLCH format for consistency and perceptual uniformity.

#### Primary Neon Accents
- **Cyan**: `oklch(60% 0.2 200)` - Primary accent for highlights, borders, and interactive elements
- **Pink/Magenta**: `oklch(55% 0.25 320)` - Secondary accent for emphasis and status indicators
- **Electric Blue**: `oklch(65% 0.22 250)` - Tertiary accent for depth and layering

#### Base Colors
- **Background Dark**: `oklch(8% 0 0)` - Deep black background (#0a0a0a)
- **Surface Primary**: `oklch(12% 0 0)` - Primary surface (#1a1a1a)
- **Surface Secondary**: `oklch(16% 0 0)` - Secondary surface (#282828)
- **Surface Tertiary**: `oklch(20% 0 0)` - Tertiary surface (#333333)

#### Text Colors
- **Text Primary**: `oklch(95% 0 0)` - Main text (#f2f2f2)
- **Text Secondary**: `oklch(75% 0 0)` - Secondary text (#c0c0c0)
- **Text Tertiary**: `oklch(55% 0 0)` - Tertiary text (#8c8c8c)

#### Status Colors
- **Success**: `oklch(70% 0.2 130)` - Green (#4ade80)
- **Warning**: `oklch(70% 0.2 60)` - Amber (#fbbf24)
- **Error**: `oklch(60% 0.25 30)` - Red (#ff6b6b)
- **Info**: `oklch(65% 0.22 250)` - Blue (#3b82f6)

### Typography

- **Font Family**: Inter, system-ui, sans-serif (developer-focused, clean)
- **Base Size**: 14px (14px = 0.875rem at 16px root)
- **Line Height**: 1.5 (readability for code and logs)

#### Scale
- **Display**: 32px / 2rem (headings, main titles)
- **Heading 1**: 24px / 1.5rem (section titles)
- **Heading 2**: 18px / 1.125rem (subsection titles)
- **Body**: 14px / 0.875rem (main content)
- **Small**: 12px / 0.75rem (labels, captions)
- **Tiny**: 11px / 0.6875rem (timestamps, metadata)

### Spacing System

- **xs**: 4px (0.25rem)
- **sm**: 8px (0.5rem)
- **md**: 12px (0.75rem)
- **lg**: 16px (1rem)
- **xl**: 24px (1.5rem)
- **2xl**: 32px (2rem)
- **3xl**: 48px (3rem)

### Visual Effects

#### Neon Glow
- **Cyan Glow**: `0 0 20px rgba(0, 255, 255, 0.5)`
- **Pink Glow**: `0 0 20px rgba(255, 0, 255, 0.5)`
- **Soft Glow**: `0 0 10px rgba(0, 255, 255, 0.2)`

#### Glassmorphism
- **Background**: `rgba(255, 255, 255, 0.05)` with `backdrop-filter: blur(10px)`
- **Border**: `1px solid rgba(0, 255, 255, 0.2)`

#### Shadows
- **Elevation 1**: `0 4px 12px rgba(0, 0, 0, 0.3)`
- **Elevation 2**: `0 8px 24px rgba(0, 0, 0, 0.4)`
- **Elevation 3**: `0 12px 32px rgba(0, 0, 0, 0.5)`

### Border Radius

- **sm**: 4px (0.25rem)
- **md**: 8px (0.5rem)
- **lg**: 12px (0.75rem)
- **full**: 9999px (rounded pill)

### Component Patterns

#### Interactive Elements
- **Buttons**: Cyan border with transparent background, hover adds soft glow
- **Inputs**: Surface secondary background, cyan border on focus, text primary
- **Cards**: Surface primary background, subtle cyan border, soft shadow

#### Status Indicators
- **Idle**: Gray text with dim border
- **Thinking**: Cyan animated pulse
- **Executing**: Pink animated pulse
- **Completed**: Green text with success color
- **Error**: Red text with error color

#### Panels
- **Console**: Monospace font, dark background, cyan text for output
- **Logs**: Timestamped entries with color-coded severity
- **Plan**: Hierarchical structure with cyan accents for active phases

### Animations

- **Pulse**: 2s infinite (thinking/executing states)
- **Glow**: 1.5s infinite (neon effects)
- **Fade**: 300ms ease-in-out (panel transitions)
- **Slide**: 200ms ease-out (sidebar/drawer animations)

### Responsive Design

- **Mobile**: 320px - 640px (single column, full-width panels)
- **Tablet**: 641px - 1024px (two-column layout)
- **Desktop**: 1025px+ (full dashboard with sidebar)

### Accessibility

- **Focus Rings**: Cyan outline with 2px width
- **Contrast**: All text meets WCAG AA standards (4.5:1 minimum)
- **Motion**: Respects `prefers-reduced-motion` for animations
- **Keyboard**: All interactive elements keyboard accessible

### Implementation Guidelines

1. Use CSS variables for all colors and spacing
2. Apply neon glows sparingly for emphasis (active states, hover)
3. Maintain glassmorphism for card/panel backgrounds
4. Use monospace font for console output and code
5. Ensure sufficient contrast for readability
6. Test animations with reduced motion preferences
7. Keep the interface minimal but powerful—avoid clutter
