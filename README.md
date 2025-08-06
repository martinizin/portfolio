# Developer Portfolio

A modern, responsive developer portfolio website built with React, TypeScript, and Tailwind CSS, featuring the sleek design aesthetic of the 10x Designers layout.

## 🚀 Features

- **Modern Design**: Dark theme with gradient accents and glass morphism effects
- **Responsive**: Fully responsive design that looks great on all devices
- **Animations**: Smooth animations powered by Framer Motion
- **TypeScript**: Full TypeScript support for better development experience
- **Component-Based**: Modular React components for easy maintenance
- **Performance**: Optimized for fast loading and smooth interactions

## 🛠️ Tech Stack

- **React 19.1.0** - Modern React with hooks and functional components
- **TypeScript 5.9** - Static type checking for better code quality
- **Tailwind CSS 4.1** - Utility-first CSS framework for rapid styling
- **Framer Motion** - Production-ready motion library for React
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing for navigation

## 📦 Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with 3D elements
│   ├── About.tsx           # About section with skills
│   ├── Projects.tsx        # Projects showcase
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer component
│   └── ThreeJSElements.tsx # Animated 3D elements
├── types/
│   └── index.ts            # TypeScript type definitions
├── App.tsx                 # Main app component
├── main.tsx               # App entry point
└── index.css              # Global styles and Tailwind
```

## 🎨 Design Features

### Hero Section
- Large typography with gradient text effects
- Floating 3D elements with CSS animations
- Interactive company logos
- Smooth scroll indicator

### About Section
- Skills progress bars with animations
- Statistical counters
- Glass morphism cards
- Floating background elements

### Projects Section
- Interactive project cards
- Hover effects and animations
- Technology tags
- GitHub integration ready

### Contact Section
- Functional contact form with validation
- Real-time form error handling
- Contact information cards
- Social media links

## 🔧 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Your primary colors
  },
  dark: {
    // Your dark theme colors
  }
}
```

### Content
Update the content in each component:
- Projects: Modify the `projects` array in `Projects.tsx`
- Skills: Update the `skills` array in `About.tsx`
- Contact: Change contact information in `Contact.tsx`

### Animations
Animations can be customized using Framer Motion variants in each component.

## 📱 Responsive Design

The portfolio is built with a mobile-first approach:
- **Mobile**: Optimized for phones (320px+)
- **Tablet**: Enhanced layout for tablets (768px+)
- **Desktop**: Full-featured desktop experience (1024px+)
- **Large Desktop**: Optimized for large screens (1440px+)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel
1. Connect your repository to Vercel
2. Vercel will automatically deploy on every push to main

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from [10x Designers](https://godly.website/website/10x-designers-981)
- Icons from [Lucide React](https://lucide.dev/)
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📞 Support

If you have any questions or need help with the project, please open an issue or contact us at hello@10xdesigners.com.