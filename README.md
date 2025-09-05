# 🏎️ Garage NFT Analytics Dashboard

A real-time analytics dashboard for the Garage NFT Marketplace on Fuel blockchain, built with Next.js and shadcn/ui components.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-latest-purple)

## 🌟 Features

### 📊 Real-Time Analytics
- **Market Overview**: Total volume, sales, floor prices, and active collections
- **Live Data**: Direct integration with Garage NFT Marketplace API
- **Auto-Refresh**: Updates every 5 minutes automatically

### 🏆 Collection Rankings
- **Top Volume**: Collections with highest trading volume
- **Highest Floor**: Premium collections by floor price  
- **Most Sales**: Collections with highest transaction count

### 🎨 Modern UI/UX
- **shadcn/ui Components**: Accessible, consistent design system
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading States**: Smooth skeleton animations
- **Error Handling**: Graceful error management with alerts

## 🚀 Quick Start

### 🌐 Live Demo
**[View Live Dashboard →](https://fspseva.github.io/garagedashboard/)**

The dashboard is deployed on GitHub Pages and updates automatically with the latest data from the Garage NFT Marketplace.

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/fspseva/garagedashboard.git
   cd garagedashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🏗️ Tech Stack

- **[Next.js 15.5.2](https://nextjs.org/)** - React framework with Turbopack
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety and better DX
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Component library built on Radix UI
- **[Lucide React](https://lucide.dev/)** - Beautiful icons
- **[Garage API](https://garage-api.bako.global)** - NFT marketplace data source

## 📈 Collections Tracked

The dashboard monitors 11 major NFT collections on Fuel blockchain:

| Collection | Description |
|------------|-------------|
| **Mr. Jim** | Multi-identity margin caller (624 pieces) |
| **Bakteria** | Micro-organism themed collection |
| **BearBros** | Bear-themed NFT series |
| **Sangoro** | Japanese-inspired artwork |
| **Koby** | Character-based collection |
| **FuelMonkees** | Fuel network themed monkeys |
| **Executoors** | Execution-themed art |
| **Fuel Dudes** | Fuel ecosystem characters |
| **Fuel BomBa** | Explosive-themed collection |
| **Fuel Pumps** | Gas station inspired art |
| **Fuel Pengus** | Penguin-themed NFTs |

## 🎯 Dashboard Sections

### Market Stats Cards
- **Total Volume** - Aggregate trading volume in FUEL tokens
- **Total Sales** - Number of completed transactions
- **Average Floor Price** - Mean floor price across active collections
- **Active Collections** - Collections with trading activity

### Rankings
- **🔥 Top Volume** - Collections by trading volume
- **💎 Highest Floor** - Premium collections by floor price
- **📈 Most Sales** - Collections with most transactions

### Collection Overview Table
- Complete metrics for all tracked collections
- Market share visualization with progress bars
- Sortable data with responsive layout

## 🛠️ Development

### Project Structure
```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard
├── components/ui/           # shadcn/ui components
│   ├── card.tsx
│   ├── badge.tsx
│   ├── button.tsx
│   ├── table.tsx
│   └── ...
└── lib/
    └── utils.ts             # Utility functions
```

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Collections

To add a new collection to the dashboard:

1. Update the `COLLECTIONS` object in `src/app/page.tsx`
2. Add the contract address and collection name
3. The dashboard will automatically include it in analytics

## 🌐 API Integration

The dashboard integrates with the Garage NFT Marketplace API:

- **Base URL**: `https://garage-api.bako.global/mainnet`
- **Collections Endpoint**: `/collections`
- **Individual Collection**: `/collections/{id}`
- **Automatic Fallback**: Individual collection fetching if batch fails

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:
- **Desktop** - Full feature set with large data tables
- **Tablet** - Adjusted layouts with grid reorganization  
- **Mobile** - Stacked cards and simplified navigation

## 🔄 Data Updates

- **Automatic Refresh** - Every 5 minutes
- **Manual Refresh** - Click refresh button
- **Error Recovery** - Automatic retry on API failures
- **Loading States** - Skeleton animations during data fetch

## 🚀 Deployment

### Vercel (Recommended)

1. **Deploy to Vercel**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Configure Environment**
   - No environment variables required
   - API calls are made client-side

### Other Platforms

The dashboard can be deployed to any platform supporting Next.js:
- Netlify
- Railway  
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Garage NFT Marketplace](https://garage-api.bako.global) - API data source
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Fuel Network](https://fuel.network/) - Blockchain platform
- [Next.js](https://nextjs.org/) - React framework

## 📞 Support

For support, questions, or feature requests:
- **GitHub Issues**: [Create an issue](https://github.com/fspseva/garagedashboard/issues)
- **Discord**: Join the Fuel Network community

---

Built with ❤️ by [Fabio Seva Pessoa](https://github.com/fspseva) using Claude Code
