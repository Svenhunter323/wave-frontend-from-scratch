# Wave Frontend

A modern Web3 application built with React, Vite, Tailwind CSS, and WalletConnect v2. This project provides a well-structured foundation for building decentralized applications with support for BNB Smart Chain.

## 🚀 Features

- **Modern Tech Stack**: React 19, Vite, Tailwind CSS
- **Web3 Integration**: WalletConnect v2, Wagmi, Viem
- **Multi-Network Support**: BNB Smart Chain Testnet and Mainnet
- **Responsive Design**: Mobile-first approach with fixed header navigation
- **Component Architecture**: Well-organized, reusable components
- **Custom Hooks**: Abstracted wallet and network management
- **Environment Configuration**: Support for environment variables
- **TypeScript Ready**: Easy migration path to TypeScript

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Basic UI components (FeatureCard, etc.)
│   ├── layout/         # Layout components (Header, Footer, Layout)
│   ├── wallet/         # Wallet-specific components
│   └── common/         # Common components (Navigation, Logo, etc.)
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── constants/          # App constants and configurations
├── config/             # Configuration files
└── assets/             # Static assets
```

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wave-frontend-from-scratch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   Edit the `.env` file with your configuration:
   - Get your WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com)

4. **Start development server**
   ```bash
   npm run dev
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_WALLETCONNECT_PROJECT_ID` | WalletConnect Project ID | Required |
| `VITE_APP_NAME` | Application name | Wave Frontend |
| `VITE_APP_DESCRIPTION` | Application description | Wave Frontend - Web3 Application |
| `VITE_APP_URL` | Application URL | https://web3modal.com |
| `VITE_DEFAULT_NETWORK` | Default network | testnet |
| `VITE_ENABLE_MAINNET` | Enable mainnet support | true |
| `VITE_ENABLE_ANALYTICS` | Enable analytics | true |

## 🎨 UI Components

### Layout Components
- **Layout**: Main layout wrapper with fixed header
- **Header**: Fixed navigation with wallet connection
- **Footer**: Application footer

### Wallet Components
- **WalletButton**: Connect wallet button
- **UserAvatar**: User avatar with wallet info dropdown
- **WalletInfo**: Display wallet information
- **NetworkSelector**: Network switching interface

### UI Components
- **FeatureCard**: Reusable feature card component
- **Logo**: Application logo component
- **Navigation**: Navigation menu component

## 🔗 Custom Hooks

### useWallet
Manages wallet connection state and provides utility functions:
```javascript
const { 
  address, 
  isConnected, 
  chain, 
  balance, 
  disconnect, 
  formatAddress, 
  formatBalance 
} = useWallet()
```

### useNetwork
Handles network switching and network information:
```javascript
const { 
  currentNetwork, 
  chain, 
  networkInfo, 
  switchNetwork, 
  isSwitching 
} = useNetwork()
```

## 🛡 Web3 Integration

This application integrates with:
- **WalletConnect v2**: For secure wallet connections
- **Wagmi**: React hooks for Ethereum
- **Viem**: TypeScript interface for Ethereum
- **Web3Modal**: Beautiful wallet connection modal

### Supported Networks
- BNB Smart Chain Testnet (Default)
- BNB Smart Chain Mainnet

## 🎯 Key Features

### Fixed Header Navigation
- Header remains fixed during scrolling
- Responsive mobile menu
- Wallet connection status
- User avatar with dropdown

### Wallet Management
- Connect/disconnect wallet
- Display wallet address and balance
- Network switching capabilities
- Transaction status indicators

### Network Support
- Easy network switching
- Network status indicators
- Support for multiple chains

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - GitHub Pages
   - AWS S3 + CloudFront

## 🔮 Future Enhancements

- [ ] TypeScript migration
- [ ] Testing framework setup (Jest, React Testing Library)
- [ ] Storybook integration
- [ ] PWA support
- [ ] Multi-language support (i18n)
- [ ] Dark/Light theme toggle
- [ ] Advanced wallet features (transaction history, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [WalletConnect](https://walletconnect.com/)
- [Wagmi](https://wagmi.sh/)
- [Viem](https://viem.sh/)