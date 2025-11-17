# Padel Sports Coaching App - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from premium sports/fitness platforms (Nike Training Club, Strava, Peloton) while maintaining unique padel-focused identity. Emphasizing dynamic energy, athletic performance, and modern tech sophistication.

## Typography System
- **Primary Font**: Inter or Manrope via Google Fonts (clean, athletic)
- **Display Font**: Outfit or Space Grotesk for headers (bold, impactful)
- **Hierarchy**:
  - Hero Headlines: text-6xl to text-7xl, font-bold
  - Section Headers: text-4xl to text-5xl, font-semibold
  - Card Titles: text-xl to text-2xl, font-semibold
  - Body Text: text-base to text-lg, font-normal
  - Stats/Metrics: text-3xl to text-4xl, font-bold (tabular numbers)

## Layout & Spacing System
**Tailwind Units**: Consistently use 4, 6, 8, 12, 16, 20, 24 for spacing
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card padding: p-6 to p-8
- Component gaps: gap-6 to gap-8
- Container max-width: max-w-7xl with px-6

## Page Structure & Components

### Landing Page
**Hero Section** (full viewport, 100vh):
- Large background image: Action shot of padel court/players in motion (blurred overlay)
- Centered content with max-w-4xl
- Headline + subheadline + dual CTA buttons (primary: "Start Training", secondary: "Watch Demo")
- Floating stats cards (3-4 cards): "500+ Players", "AI-Powered Analysis", "Expert Coaches"
- Smooth scroll indicator at bottom

**Features Section** (3-column grid on desktop):
- AI Technique Analyzer with animated icon
- Live Coaching Sessions
- Performance Analytics
- Each card: icon, title, description, subtle hover lift effect

**How It Works** (horizontal timeline/steps):
- 4 steps with connecting line
- Step cards with number, title, description
- Alternating image/content layout

**Coaching Dashboard Preview**:
- Large screenshot/mockup of dashboard interface
- Stats overlay: charts, progress rings, achievement badges
- Side-by-side layout on desktop

**Pricing/CTA Section**:
- Centered content with gradient background treatment
- 3 pricing tiers in cards with feature lists
- Highlighted "Popular" tier

### Dashboard Layout
**Sidebar Navigation** (fixed left, w-64):
- Logo at top
- Navigation items with icons
- User profile at bottom
- Active state with accent treatment

**Main Content Area**:
- Stats Overview (4-card grid): Sessions Completed, Hours Trained, Skill Level, Next Session
- Recent Activity Feed (timeline style)
- Upcoming Sessions (card list with coach avatars)
- Performance Charts (line graphs, progress bars)

### AI Technique Analyzer
**Upload Section**:
- Large dropzone (dashed border, centered icon)
- File format indicators
- Preview area for uploaded media

**Analysis Results**:
- Split view: Original video/image (left) | AI Annotations (right)
- Feedback cards below with technique tips
- Score indicators with circular progress

### Session Booking
**Calendar Interface**:
- Month view with available slots highlighted
- Time slot selection (grid layout)
- Coach cards with avatars, ratings, specialties
- Quick filters (skill level, availability, language)

### Training Drills Library
**Grid Layout** (2-3 columns):
- Video thumbnail cards with play overlay
- Difficulty badges (Beginner/Intermediate/Advanced)
- Duration and equipment tags
- Category filters (serving, volleys, strategy)

## Component Specifications

### Cards
- Rounded corners: rounded-xl to rounded-2xl
- Shadow elevation: shadow-md with hover:shadow-xl
- Border: border with subtle contrast
- Padding: p-6 to p-8

### Buttons
- Primary: Solid fill, rounded-lg, px-6 py-3, font-semibold
- Secondary: Outline style, same dimensions
- Icon buttons: square aspect ratio, centered icon
- Blurred backgrounds when over images (backdrop-blur-md)

### Navigation
- Sticky header: backdrop-blur with semi-transparent background
- Mobile: hamburger menu → full-screen overlay
- Active states: underline or background pill

### Stats Display
- Large numbers with small labels below
- Circular progress indicators (for percentages)
- Sparkline charts for trends
- Badge components for achievements

## Animation Strategy
**Framer Motion Implementation**:
- Page transitions: Smooth fade + slight slide (50ms delay)
- Card entrance: Stagger children by 100ms with fade-up
- Hover states: Scale 1.02, shadow expansion (200ms ease)
- Stats counters: Count-up animation on scroll into view
- Hero elements: Parallax scroll effect (subtle)
- Navigation: Slide-in mobile menu (300ms ease-out)

**Micro-interactions**:
- Button press: Scale down 0.98
- Toggle switches: Smooth slide transition
- Checkbox/radio: Check mark draw animation
- Loading states: Skeleton screens with shimmer effect

## Responsive Behavior
- Desktop (lg): Multi-column grids, sidebar visible
- Tablet (md): 2-column grids, collapsible sidebar
- Mobile: Single column, bottom navigation, full-width cards

## Images
**Hero Section**: Full-width action shot of padel match (players mid-swing, dynamic court angle, professional photography quality)

**Dashboard**: Screenshot mockups showing charts and stats

**Drills Library**: Video thumbnails of technique demonstrations

**Coaching Profiles**: Professional headshots of coaches

**Feature Illustrations**: Custom graphics for AI analysis visualization

All images should have subtle gradient overlays when text is placed over them, maintaining readability and visual hierarchy.