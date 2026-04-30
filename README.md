# H2I 26 Web Starter Code

Welcome to the web starter template built with **Next.js** and **React**!

## Project Overview

This starter template includes:

- **Next.js 16.2.4** - React framework with server-side rendering and static site generation
- **React 19.2.4** - UI library for building interactive user interfaces
- **ESLint** - Code quality and style enforcement
- **App Router** - Modern Next.js file-based routing system
- **CSS Modules** - Scoped styling to prevent CSS conflicts

## Project Structure

```
├── public/                 # Static assets (images, fonts, etc.)
├── src/
│   └── app/
│       ├── layout.js       # Root layout component (header, nav, metadata)
│       ├── page.js         # Homepage / main entry point
│       ├── page.module.css # Scoped styles for the homepage
│       └── globals.css     # Global styles applied to the entire app
├── package.json            # Project dependencies and scripts
├── next.config.mjs         # Next.js configuration
├── eslint.config.mjs       # ESLint rules and configuration
└── jsconfig.json           # JavaScript compiler options
```

### Key Components

- **`app/layout.js`** - Root layout component that wraps all pages. Use this for global navigation, headers, and metadata.
- **`app/page.js`** - The main homepage component. Edit this file to modify what appears at `/`.
- **`app/page.module.css`** - Scoped CSS for the homepage (styles only apply to `page.js`).
- **`app/globals.css`** - Global styles that apply to the entire application.

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone https://github.com/lablueprint/h2i-26-web-starter-code.git

cd h2i-26-web-starter-code
```

2. Install dependencies:
```bash
npm install
```

### Running the Development Server

Start the local development server:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

**Hot Reload**: The app will automatically update as you edit files. 

## Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build the project for production
npm start         # Start production server
npm run lint      # Run ESLint to check code quality
```

## Development Workflow

### Editing Pages

1. **Homepage**: Edit `src/app/page.js` to modify the main page content.
2. **Create New Pages**: Add new files in `src/app/` (e.g., `about.js` creates `/about` route).
3. **Styling**: Use CSS Modules (`*.module.css`) for scoped styles or edit `globals.css` for global styles.

### Adding Styles

- **Global Styles**: Edit `app/globals.css` to apply styles across all pages
- **Component Styles**: Create `.module.css` files next to your components for scoped styling:
  ```javascript
  import styles from './MyComponent.module.css';
  
  export default function MyComponent() {
    return <div className={styles.container}>Content</div>;
  }
  ```

### Code Quality

Run ESLint to check for code quality issues:

```bash
npm run lint
```

Fix auto-fixable issues:

```bash
npm run lint -- --fix
```

## Next Steps

### Add a New Page

1. Create a new file in `src/app/` (e.g., `contact.js`)
2. Export a default React component:
   ```javascript
   export default function Contact() {
     return <h1>Contact Us</h1>;
   }
   ```
3. The page is automatically available at `/contact`

### Add a Reusable Component

1. Create a new file: `src/app/components/MyComponent.js`
2. Export a function:
   ```javascript
   export default function MyComponent() {
     return <div>My Component</div>;
   }
   ```
3. Import and use it in other files

### Use External Libraries

Install a package:

```bash
npm install package-name
```

Then import it in your code:

```javascript
import PackageName from 'package-name';
```

## Deployment

The easiest way to deploy this app is using **Vercel** (the creators of Next.js):

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel automatically detects Next.js and deploys it

For other deployment options, see [Next.js Deployment Documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Troubleshooting

**Port 3000 already in use**: Run on a different port:
```bash
npm run dev -- -p 3001
```

**Dependencies not installing**: Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

**Linting errors**: Auto-fix most issues:
```bash
npm run lint -- --fix
```

---

## Happy coding! 
For questions about Next.js or React, refer to the learning resources. 

### Learning Resources

- [Next.js Documentation](https://nextjs.org/docs) - Comprehensive Next.js guide
- [React Documentation](https://react.dev) - React concepts and API reference
- [App Router Guide](https://nextjs.org/docs/app) - Next.js routing and layouts
- [CSS Modules Documentation](https://nextjs.org/docs/app/building-your-application/styling/css-modules) - How to use CSS Modules
- [ESLint Documentation](https://eslint.org/docs) - Code quality rules
