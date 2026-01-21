## Tech Stack

### Frontend

- **Framework**: Next.js 16 (React 19.2)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React


### Infrastructure

- **Hosting**: Vercel (recommended)
- **PWA Support**: Service Workers, Web App Manifest
- **Offline Capability**: Cache-first strategy with network fallback
- **Version Control**: Git & GitHub


## Installation

### Prerequisites

- Node.js 18+ and npm/yarn
- Git


### Local Setup

```shellscript
# Clone the repository
git clone https://github.com/yourusername/digital-civic-hub.git
cd digital-civic-hub

# Install dependencies
npm install
# or
yarn install

# Run development server
npm run dev
# or
yarn dev

# Open browser and navigate to
# http://localhost:3000
```

### Build for Production

```shellscript
# Build the application
npm run build

# Start production server
npm start
```

## Project Structure

```plaintext
digital-civic-hub/
├── app/
│   ├── page.tsx                 # Home page with category navigation
│   ├── layout.tsx               # Root layout with PWA setup
│   ├── globals.css              # Global styles and design tokens
│   ├── loading.tsx              # Loading component
│   ├── emergency/
│   │   └── page.tsx             # Emergency services hub
│   ├── schemes/
│   │   └── page.tsx             # Government schemes
│   ├── education/
│   │   └── page.tsx             # Education resources
│   ├── health/
│   │   └── page.tsx             # Health services
│   ├── utilities/
│   │   └── page.tsx             # Public utilities
│   ├── agriculture/
│   │   └── page.tsx             # Agriculture & livelihood
│   ├── legal/
│   │   └── page.tsx             # Legal aid & rights
│   ├── transport/
│   │   └── page.tsx             # Transport services
│   ├── skills/
│   │   └── page.tsx             # Skills & jobs
│   ├── feedback/
│   │   └── page.tsx             # Feedback form
│   └── tutorials/
│       └── page.tsx             # Learning modules
├── public/
│   ├── manifest.json            # PWA manifest
│   └── sw.js                    # Service worker script
├── components/
│   └── ui/                      # shadcn/ui components
├── hooks/                       # Custom React hooks
├── lib/                         # Utility functions
├── next.config.mjs              # Next.js configuration
├── package.json                 # Dependencies
└── tsconfig.json                # TypeScript configuration
```

## Usage

### Home Page Navigation

1. Open the application on any device
2. Toggle between English and Tamil using the globe icon
3. Click on any category card to access that section
4. Use search to find specific resources


### Offline Access

- Service worker automatically caches all pages on first visit
- Offline indicator badge appears when internet is unavailable
- All cached pages are accessible offline


### Language Switching

- Click the globe icon in the header on any page
- Content updates instantly to selected language
- Selection persists during the session


### Sharing

- Click the share icon to use native web share (WhatsApp, SMS, Email)
- Works best on mobile devices with installed social apps


## Deployment

### Deploy to Vercel

```shellscript
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add domain and environment variables as needed
```

### Deploy to GitHub Pages

1. Build the project: `npm run build`
2. Push to GitHub
3. Enable GitHub Pages in repository settings
4. Select `main` branch as source


## Features in Detail

### Accessibility

- WCAG 2.1 Level AA compliance
- Semantic HTML with proper heading hierarchy
- ARIA labels for interactive elements
- Color contrast ratios ≥ 4.5:1
- Keyboard navigation support


### Performance

- Mobile-first responsive design
- Optimized images and assets
- Efficient CSS with Tailwind utilities
- Service worker caching strategies
- Lazy loading capabilities


### Security

- No sensitive data stored locally
- Input validation on forms
- Secure external links (noopener, noreferrer)
- HTTPS ready


## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)


## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and test thoroughly
4. Commit with descriptive messages: `git commit -m 'Add amazing feature'`
5. Push to your fork: `git push origin feature/amazing-feature`
6. Open a Pull Request


### Areas for Contribution

- Additional language translations
- More institutional resources and contacts
- Improved offline caching strategies
- Accessibility enhancements
- Performance optimizations
- Bug fixes and issue resolution
- Documentation improvements


## Known Limitations

- Requires basic internet for initial setup and service worker registration
- Some external links may not work without active internet
- Phone call links require compatible devices
- Location-based services not yet implemented


## Roadmap

- Location-based nearest services finder
- Push notifications for important updates
- Citizen feedback analytics dashboard
- Multi-language expansion (Hindi, Kannada, etc.)
- Video tutorials and guides
- WhatsApp integration for query handling
- Admin panel for content management
- Accessibility audit and improvements
- Performance monitoring and optimization
- Mobile app versions (iOS/Android)


## Troubleshooting

### Service Worker Not Registering

- Clear browser cache and cookies
- Check browser console for errors
- Ensure HTTPS is used (or localhost for development)


### Offline Pages Not Loading

- Verify service worker is active in DevTools > Application > Service Workers
- Hard refresh the page (Ctrl+Shift+R)
- Re-register the service worker


### Language Not Switching

- Refresh the page
- Clear browser cache
- Check if JavaScript is enabled


## License

This project is licensed under the MIT License - see the LICENSE file for details.

Contributions and derivative works are welcomed for non-commercial, community-benefit purposes.

## Credits

### Development

- **Built by**: IIT Tirupati NSS Unit
- **Framework**: Next.js by Vercel
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **Icons**: Lucide React


### Community

This project was created with the vision of serving the Kanchipuram community and demonstrating the power of technology for social good.

## Contact & Support

### Report Issues

- Create an issue on GitHub


### Feedback

- Submit feedback through the in-app Feedback form
- Suggest improvements and new features
- Help us improve the resource content


### Get Involved

- Contribute code improvements
- Translate content to additional languages
- Share local resources and information
- Help test on different devices and networks
