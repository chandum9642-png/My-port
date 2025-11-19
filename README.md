# Chandu Marru - Senior Java Full Stack Developer Portfolio

A modern, responsive portfolio website showcasing 8+ years of experience as a Senior Java Full Stack Developer specializing in enterprise applications, microservices, cloud-native architectures, and full-stack development.

## Features

- **Responsive Design**: Mobile-first approach with beautiful layouts for all devices
- **Modern Stack**: Built with React 18, TypeScript, and Framer Motion animations
- **Smooth Animations**: Engaging animations and transitions using Framer Motion
- **Component-Based Architecture**: Modular, reusable components for easy maintenance
- **Professional Sections**:
  - Hero Section with call-to-action
  - About Me with highlights
  - Skills & Expertise showcase
  - Professional Experience timeline
  - Featured Projects portfolio
  - Contact form
  - Footer with social links

## Technologies Used

### Frontend

- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Framer Motion** - Advanced animations
- **React Icons** - Icon library
- **React Router** - Navigation
- **CSS3** - Modern styling with CSS variables

### Backend Ready

- Node.js/Express (can be added for form handling)
- RESTful API integration support

## Project Structure

```
src/
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── pages/
├── styles/
│   ├── index.css
│   ├── Navigation.css
│   ├── Hero.css
│   ├── About.css
│   ├── Skills.css
│   ├── Experience.css
│   ├── Projects.css
│   ├── Contact.css
│   ├── Footer.css
│   └── App.css
├── App.tsx
└── index.tsx
public/
└── index.html
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:

```bash
cd "my portfolio"
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The application will open at `http://localhost:3000`

## Available Scripts

### Development

```bash
npm start
```

Runs the app in development mode with hot reloading.

### Build

```bash
npm build
```

Creates an optimized production build.

### Testing

```bash
npm test
```

Runs the test suite.

## Customization

### Update Personal Information

Edit the component files to customize:

- **Hero Section**: Update title, subtitle, and call-to-action buttons in `Hero.tsx`
- **About Section**: Modify bio and highlights in `About.tsx`
- **Skills**: Update skill categories and technologies in `Skills.tsx`
- **Experience**: Add/edit work experience in `Experience.tsx`
- **Projects**: Showcase projects in `Projects.tsx`
- **Contact**: Update contact information in `Contact.tsx`
- **Social Links**: Update social media URLs in Navigation and Footer

### Styling

- Modify CSS variables in `src/styles/index.css` for global color changes
- Each component has its own CSS file for specific styling
- Responsive breakpoints are set at 768px and 1024px

## Color Scheme

The portfolio uses a modern color scheme defined in CSS variables:

- **Primary Color**: `#007bff` (Blue)
- **Secondary Color**: `#0056b3` (Dark Blue)
- **Accent Color**: `#ff6b6b` (Red)
- **Text Dark**: `#1a1a1a`
- **Text Light**: `#666666`

## Performance Optimizations

- Component code splitting with lazy loading support
- CSS optimization with minimal bundle size
- Smooth animations optimized for 60fps
- Mobile-first responsive design

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Deploy the build folder to Netlify
```

### Deploy to GitHub Pages

1. Update `package.json` with homepage URL
2. Install `gh-pages` package
3. Add deploy scripts to `package.json`
4. Run `npm run deploy`

## SEO Optimization

- Meta tags for description and viewport
- Semantic HTML structure
- Proper heading hierarchy
- Fast loading times
- Mobile-responsive design

## Accessibility

- Semantic HTML elements
- ARIA labels where appropriate
- Keyboard navigation support
- High color contrast ratios
- Focus indicators on interactive elements

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Blog section
- [ ] Certificate showcase
- [ ] Speaking engagements
- [ ] Testimonials section
- [ ] Backend API for contact form
- [ ] Analytics integration
- [ ] PDF resume download
- [ ] Multi-language support

## Contributing

Feel free to fork and submit pull requests for any improvements.

## License

This project is open source and available under the MIT License.

## Contact

**Chandu Marru**

- Email: chandu.marru@example.com
- Phone: +1 (555) 123-4567
- LinkedIn: linkedin.com/in/chandumarru
- GitHub: github.com/chandurao77

---

**Built with ❤️ using React, TypeScript, and Modern Web Technologies**
