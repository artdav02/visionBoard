# BOARDBASE® - Vision Board E-Commerce Platform

A modern, full-featured e-commerce platform for creating and purchasing customizable vision boards. Built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### Core Functionality
- **Product Catalog** - Browse and view vision board templates and products
- **Custom Design Tool** - Create your own vision boards with drag-and-drop functionality
- **Shopping Cart** - Add items, manage quantities, and proceed to checkout
- **User Authentication** - Secure login/signup system with profile management
- **Order Management** - Track order history and view order details
- **Policy Modals** - Comprehensive Terms of Service, Privacy Policy, Cookie Policy, and Refund Policy

### User Features
- **User Profiles** - Manage account information, edit credentials, change passwords
- **Order History** - View past orders with status tracking
- **Settings** - Customize notification and shipping preferences
- **Guest Checkout** - Option to checkout without creating an account

## 🛠️ Tech Stack

- **React 19** - UI library with latest features
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations and transitions
- **React Hot Toast** - Beautiful toast notifications
- **Konva & React-Konva** - Canvas-based design tools
- **jsPDF** - PDF generation for downloads

## 📦 Installation

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd visionBoard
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

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header with cart and profile
│   ├── Footer.tsx      # Footer with legal links and modals
│   ├── PolicyModal.tsx # Modal component for policies
│   └── ...
├── pages/              # Page components
│   ├── Home.tsx        # Landing page
│   ├── ProductsPage.tsx # Product listing
│   ├── Login.tsx       # Authentication page
│   ├── Profile.tsx     # User profile and settings
│   ├── Cart.tsx        # Shopping cart
│   ├── Checkout.tsx    # Checkout flow
│   └── ...
├── contexts/           # React Context providers
│   ├── AuthContext.tsx # Authentication state management
│   └── CartContext.tsx # Shopping cart state management
└── ...
```

## 🔐 Test Account

For testing purposes, a default test account is created:
- **Email:** test@gmail.com
- **Password:** test

## 🎨 Key Features in Detail

### Authentication System
- Secure login/signup with email validation
- Password management
- Session persistence with localStorage
- Protected routes

### Shopping Experience
- Product browsing and filtering
- Custom design tool with templates
- Real-time cart updates
- Guest and authenticated checkout flows
- Order confirmation and tracking

### User Profile
- Editable user information
- Password change functionality
- Order history with status badges
- Account settings and preferences

### Legal Compliance
- Comprehensive Terms of Service
- Detailed Privacy Policy
- Cookie Policy with opt-out information
- Strict Refund Policy
- All policies accessible via modal popups

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory, ready to be deployed to any static hosting service like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any other static hosting provider

## 📝 License

This project is private and proprietary.

## 👥 Contributing

This is a private project. For questions or issues, please contact the development team.

## 📧 Contact

For support or inquiries:
- Email: hello@boardbase.com
- Phone: +1 (555) 123-4567

---

Made with ❤️ for dreamers and goal achievers
