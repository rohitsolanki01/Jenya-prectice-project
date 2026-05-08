# ShopHub - E-Commerce Application

A professional e-commerce application built with React, Redux, and Material-UI. This project demonstrates modern React development practices with state management, authentication, and product management.

## Features

✨ **User Authentication**
- JWT-based login system using dummyjson.com API
- Secure token storage in localStorage
- Protected routes for authenticated users

🛍️ **Product Management**
- Display all products from dummyjson.com API
- Category-wise filtering
- Pagination for better performance
- Product cards with ratings and pricing

🛒 **Shopping Cart**
- Add/remove products from cart
- Update product quantities
- Cart count display in header
- Redux state management for cart

💳 **Checkout**
- Comprehensive order summary
- Tax and shipping calculation
- Quantity management
- Order placement functionality

🎨 **User Interface**
- Material-UI components for modern design
- Responsive layout (mobile, tablet, desktop)
- Professional color scheme
- Intuitive navigation

## Tech Stack

- **Frontend Framework**: React 19.2.5
- **State Management**: Redux with Redux Toolkit
- **Routing**: React Router DOM v6
- **UI Library**: Material-UI (MUI) v5
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Styling**: Emotion (MUI's styling solution)

## Project Structure

```
src/
├── components/           # Reusable React components
│   ├── Header.jsx        # Navigation header
│   ├── ProductCard.jsx   # Product display card
│   └── PrivateRoute.jsx  # Route protection
├── pages/                # Page components
│   ├── Login.jsx         # Authentication page
│   ├── Home.jsx          # Product listing
│   └── Checkout.jsx      # Cart & checkout
├── redux/                # Redux store setup
│   ├── store.js          # Store configuration
│   └── slices/           # Redux slices
│       ├── authSlice.js  # Auth state
│       ├── cartSlice.js  # Cart state
│       └── productSlice.js # Products state
├── services/             # API services
│   └── api.js            # API calls & axios setup
├── utils/                # Utility functions
├── App.jsx               # Main app component
└── main.jsx              # Entry point
```

## Installation & Setup

### Prerequisites
- Node.js 16 or higher
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd precticale-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Usage

### Demo Credentials
The application uses dummyjson.com for authentication. Use these demo credentials:

- **Username**: `emilys`
- **Password**: `emilyspass`

### How to Use

1. **Login**: Enter demo credentials on the login page
2. **Browse Products**: View all products on the home page
3. **Filter by Category**: Click category chips to filter products
4. **Pagination**: Navigate through product pages
5. **Add to Cart**: Click "Add to Cart" button on any product
6. **View Cart**: Click cart icon in header to see checkout page
7. **Checkout**: Review order summary and place order
8. **Logout**: Click account menu and logout

## Implementation Details

### Authentication Flow

1. User enters credentials on login page
2. Credentials validated against dummyjson.com auth API
3. JWT token received and stored in localStorage
4. User redirected to home page
5. Token included in all subsequent API requests
6. Protected routes check authentication status

### State Management

The application uses Redux Toolkit for centralized state management:

- **Auth Slice**: Manages user authentication state, token, and user info
- **Cart Slice**: Manages shopping cart items and total price
- **Product Slice**: Manages products, filtering, and pagination

### API Integration

All API calls are made through a centralized Axios instance with:
- Base URL configuration
- Automatic token injection in request headers
- Error handling
- Request interceptors

### Component Architecture

- **Header**: Displays navigation, cart count, and user menu
- **ProductCard**: Reusable card component for displaying products
- **PrivateRoute**: Wrapper component for route protection
- **Pages**: Page-level components for different routes

## Features Implemented

✅ React application with proper structure
✅ Redux integration for state management
✅ User authentication with JWT
✅ Product display and filtering
✅ Category-wise filtering
✅ Pagination functionality
✅ Shopping cart with Redux
✅ Add to cart functionality
✅ Cart count in header
✅ Checkout page with order summary
✅ Responsive Material-UI design
✅ Error handling and validation
✅ Protected routes

## Challenges & Solutions

### Challenge 1: CORS Issues with API
**Solution**: Used direct API endpoints from dummyjson.com which support CORS

### Challenge 2: Token Management
**Solution**: Implemented localStorage for secure token storage and request interceptors

### Challenge 3: Pagination Performance
**Solution**: Implemented client-side pagination with Redux state management

### Challenge 4: Responsive Design
**Solution**: Used Material-UI's Grid system and responsive props

## Improvements Made

1. **Error Handling**: Comprehensive error messages and user feedback
2. **Loading States**: Loading indicators during API calls
3. **Validation**: Form validation for login
4. **UI/UX**: Professional Material-UI design with smooth transitions
5. **Performance**: Optimized re-renders with proper Redux selectors
6. **Code Organization**: Clean folder structure and modular components
7. **Security**: JWT token security and protected routes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Product search functionality
- Wishlist feature
- Product reviews and ratings
- User profile management
- Order history
- Payment integration
- Admin dashboard
- Email notifications

## Git Repository Setup

```bash
# Initialize git repository
git init

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: E-commerce application with Redux"

# Add remote repository (replace with your repo URL)
git remote add origin <your-repo-url>

# Push to repository
git push -u origin main
```

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.

---

**Project Completion Date**: May 8, 2026
**Developer Notes**: This application follows modern React best practices with Redux state management, demonstrating proper component architecture, API integration, and user authentication workflows.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
