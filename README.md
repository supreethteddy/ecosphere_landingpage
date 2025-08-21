# v0 AI Calling Assistant Clone

A Next.js application that recreates the v0.dev interface with a beautiful loading animation and modern UI components.

## Features

- 🎨 Beautiful loading animation with orange gradient effects
- ⚡ Built with Next.js 14 and TypeScript
- 🎯 Tailwind CSS for styling
- 📱 Responsive design
- 🚀 Fast development with hot reload

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
├── app/                    # Next.js 13+ app directory
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout component
│   └── page.tsx           # Main page component
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## Customization

The main component is located in `app/page.tsx`. You can:

- Modify the loading animation timing
- Change colors and gradients
- Add new UI elements
- Implement additional functionality

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React 18** - UI library

## Deployment

This project can be deployed to:

- Vercel (recommended)
- Netlify
- Any static hosting service

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

