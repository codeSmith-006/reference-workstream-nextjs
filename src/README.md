# WorkStream - Next.js Homepage

A complete Next.js homepage for WorkStream, a smart project and team management platform. This project has been converted from TypeScript to JSX while maintaining all design and functionality.

## Features

- ✅ Complete dark/light mode system with theme toggle
- ✅ Responsive design that works on all devices
- ✅ Professional SaaS styling similar to ClickUp, Linear, or Notion
- ✅ Hero section with compelling messaging
- ✅ Features showcase with detailed explanations
- ✅ Use cases for different types of teams
- ✅ Interactive demo section
- ✅ Pricing plans with comparison
- ✅ Customer testimonials with carousel
- ✅ Call-to-action banner
- ✅ Comprehensive footer

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **UI Components**: Custom components built with Radix UI primitives
- **Language**: JavaScript (JSX) - No TypeScript

## Project Structure

```
├── app/
│   ├── layout.jsx          # Root layout with ThemeProvider
│   └── page.jsx            # Main homepage
├── components/
│   ├── CtaBanner.jsx       # Call-to-action banner
│   ├── Features.jsx        # Features section
│   ├── Footer.jsx          # Footer component
│   ├── Hero.jsx            # Hero section
│   ├── InteractiveDemo.jsx # Demo video section
│   ├── Navigation.jsx      # Header navigation
│   ├── Pricing.jsx         # Pricing plans
│   ├── Testimonials.jsx    # Customer testimonials
│   ├── ThemeProvider.jsx   # Theme context provider
│   ├── ThemeToggle.jsx     # Dark/light mode toggle
│   ├── UseCases.jsx        # Use cases section
│   ├── figma/
│   │   └── ImageWithFallback.tsx # Image component (keep as .tsx)
│   └── ui/                 # Reusable UI components
├── styles/
│   └── globals.css         # Global styles and theme variables
├── next.config.js          # Next.js configuration
└── package.json           # Dependencies and scripts
```

## Color Scheme

### Light Mode
- Background: `#F9FAFB`
- Text: `#111827`
- Primary: `#1E40AF` / `#3B82F6`
- Accent: `#FACC15`

### Dark Mode
- Background: `#0F172A`
- Text: `#E2E8F0`
- Primary: `#3B82F6` / `#60A5FA`
- Accent: `#FACC15`

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Theme System

The theme system uses React Context and localStorage for persistence. The `ThemeProvider` wraps the entire application and provides theme state to all components. The theme toggle in the navigation allows users to switch between light and dark modes.

All components are designed to automatically adapt their colors based on the current theme using CSS custom properties defined in `globals.css`.

## Customization

- **Colors**: Modify the CSS custom properties in `styles/globals.css`
- **Content**: Update the data arrays in each component (testimonials, features, etc.)
- **Styling**: All components use Tailwind CSS classes for easy customization
- **Layout**: Components are modular and can be easily rearranged or modified

## Deployment

This is a standard Next.js application and can be deployed to any platform that supports Next.js:

- Vercel (recommended)
- Netlify
- AWS Amplify
- Digital Ocean App Platform
- Self-hosted with Node.js

## Notes

- All components have been converted from TypeScript to JSX
- The design maintains the professional SaaS aesthetic
- Theme transitions are smooth with CSS transitions
- The application is fully responsive
- All interactive elements maintain accessibility standards