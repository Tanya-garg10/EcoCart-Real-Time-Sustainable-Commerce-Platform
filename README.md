# 🌱 EcoCart - Sustainable Shopping Platform

> Verified sustainability through blockchain technology and AI-powered product scanning

![EcoCart](https://img.shields.io/badge/EcoCart-Sustainable-green)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![Pathway](https://img.shields.io/badge/Pathway-Integrated-orange)

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Pathway Integration](#pathway-integration)
- [Documentation](#documentation)
- [Contributing](#contributing)

## 🌍 About

EcoCart is a sustainable shopping platform that helps users make environmentally conscious purchasing decisions. Every product is verified through blockchain technology, and users can scan products using AI to verify their eco-credentials.

### Key Highlights

- 🔍 **AI Lens Scan** - Instant sustainability verification
- 🔐 **Blockchain Verified** - Tamper-proof eco-credentials
- 🏆 **EcoPoints Rewards** - Earn points for sustainable actions
- 🤝 **Artisan Network** - Support verified local eco-producers
- 📊 **Real-time Dashboard** - Track your environmental impact
- 🔄 **Live Data** - Dynamic product catalog with real-time updates

## ✨ Features

### For Users

- **Product Scanning**: AI-powered product verification
- **Eco-Score System**: Visual sustainability ratings (0-100)
- **Impact Tracking**: Monitor CO₂ reduction, waste diverted, water saved
- **Rewards Program**: Earn EcoPoints for sustainable actions
- **Verified Products**: Blockchain-backed product authenticity
- **Artisan Marketplace**: Support local eco-friendly producers

### For Developers

- **Pathway Framework**: Real-time data processing backend
- **Dynamic Data**: Live product updates and statistics
- **REST API**: Complete backend API with FastAPI
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: Shadcn-ui components with Tailwind CSS
- **Responsive Design**: Mobile-first approach

## 🛠️ Tech Stack

### Frontend

- **React 18.3** - UI library
- **TypeScript 5.8** - Type safety
- **Vite 5.4** - Build tool
- **Tailwind CSS** - Styling
- **Shadcn-ui** - Component library
- **Framer Motion** - Animations
- **React Query** - Data fetching & caching
- **React Router** - Navigation
- **Recharts** - Data visualization

### Backend

- **Python 3.10+** - Backend language
- **FastAPI** - REST API framework
- **Pathway Framework** - Real-time data processing
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

### Tools & Libraries

- **Lucide React** - Icons
- **date-fns** - Date utilities
- **Zod** - Schema validation
- **React Hook Form** - Form handling

## � Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.10+
- **Git**

### Installation

#### 1. Clone the Repository

```bash
git clone <YOUR_GIT_URL>
cd ecocart
```

#### 2. Install Frontend Dependencies

```bash
npm install
```

#### 3. Install Backend Dependencies

**Windows:**
```bash
py -m pip install -r requirements.txt
```

**Mac/Linux:**
```bash
pip install -r requirements.txt
```

#### 4. Environment Setup

Create a `.env` file in the root directory:

```env
VITE_PATHWAY_API_URL=http://localhost:8000
VITE_PATHWAY_API_KEY=
```

### Running the Application

#### Start Backend Server

**Windows:**
```bash
py pathway_server.py
```

**Mac/Linux:**
```bash
python pathway_server.py
```

Backend will run at: `http://localhost:8000`

#### Start Frontend Server

```bash
npm run dev
```

Frontend will run at: `http://localhost:8080`

### Access the Application

- **Home**: http://localhost:8080
- **Products**: http://localhost:8080/products
- **Dashboard**: http://localhost:8080/dashboard
- **Pathway Demo**: http://localhost:8080/pathway
- **API Docs**: http://localhost:8000/docs

## 📁 Project Structure

```
ecocart/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn-ui components
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── NavLink.tsx      # Navigation links
│   │   └── EcoScoreRing.tsx # Eco-score visualization
│   │
│   ├── pages/
│   │   ├── Index.tsx        # Home page
│   │   ├── Products.tsx     # Product catalog (Dynamic)
│   │   ├── Dashboard.tsx    # User dashboard (Dynamic)
│   │   ├── ScanPage.tsx     # Product scanning
│   │   ├── Rewards.tsx      # Rewards program
│   │   ├── PathwayDemo.tsx  # Pathway integration demo
│   │   └── NotFound.tsx     # 404 page
│   │
│   ├── hooks/
│   │   ├── usePathway.ts    # Pathway integration hooks
│   │   └── use-toast.ts     # Toast notifications
│   │
│   ├── lib/
│   │   ├── pathway.ts       # Pathway client
│   │   └── utils.ts         # Utility functions
│   │
│   ├── assets/              # Images and static files
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
│
├── public/
│   ├── favicon.ico          # EcoCart favicon
│   └── robots.txt           # SEO configuration
│
├── pathway_server.py        # Backend API server
├── requirements.txt         # Python dependencies
├── package.json             # Node dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # Tailwind config
├── vite.config.ts           # Vite config
└── README.md                # This file
```

## 🔄 Pathway Integration

EcoCart uses Pathway framework for real-time data processing and live updates.

### Features

- **Real-time Data**: Products and dashboard update automatically
- **REST API**: Complete backend API with multiple endpoints
- **Streaming**: Server-Sent Events for live updates
- **Type Safety**: Full TypeScript integration
- **Error Handling**: Graceful error states and retry logic

### API Endpoints

- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/{id}` - Get single product
- `GET /api/dashboard/stats` - Get dashboard statistics
- `POST /api/process` - Process input data
- `GET /api/stream` - Real-time data stream
- `GET /api/data` - Sample data endpoint

### Usage Example

```typescript
import { usePathwayQuery } from '@/hooks/usePathway';

function MyComponent() {
  const { data, isLoading } = usePathwayQuery('/api/products', {
    refetchInterval: 5000 // Auto-refresh every 5 seconds
  });
  
  return <div>{JSON.stringify(data)}</div>;
}
```

## 📚 Documentation

Comprehensive documentation is available in the following files:

### Quick Start
- **[START_HERE.md](START_HERE.md)** - Main overview and getting started
- **[QUICKSTART.md](QUICKSTART.md)** - 5-minute setup guide
- **[WINDOWS_SETUP.md](WINDOWS_SETUP.md)** - Windows-specific instructions

### Integration Guides
- **[PATHWAY_INTEGRATION.md](PATHWAY_INTEGRATION.md)** - Pathway framework details
- **[PATHWAY_DEMO_GUIDE.md](PATHWAY_DEMO_GUIDE.md)** - Demo page usage guide
- **[DYNAMIC_FEATURES.md](DYNAMIC_FEATURES.md)** - Dynamic features overview

### Technical Documentation
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture and design
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Detailed setup instructions
- **[CHECKLIST.md](CHECKLIST.md)** - Setup verification checklist

## 🎨 Available Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode

# Code Quality
npm run lint         # Lint code
```

## 🌐 Environment Variables

```env
# Backend API Configuration
VITE_PATHWAY_API_URL=http://localhost:8000
VITE_PATHWAY_API_KEY=your_api_key_here
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- **Shadcn-ui** - Beautiful component library
- **Pathway** - Real-time data processing framework
- **Lucide** - Icon library
- **Tailwind CSS** - Utility-first CSS framework

## 📞 Support

For support and questions:
- Check the [documentation files](/)
- Open an issue on GitHub
- Review the [API documentation](http://localhost:8000/docs)

## 🎯 Roadmap

- [ ] Mobile app development
- [ ] Blockchain integration for product verification
- [ ] AI-powered product recommendations
- [ ] Social features and community
- [ ] Advanced analytics dashboard
- [ ] Multi-language support

---

**Made with 💚 for a sustainable future**

*EcoCart - Making sustainability verifiable*
