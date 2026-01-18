# 🍳 MAS'S RECIPES - Recipe API Integration Project

A modern, full-featured recipe management application built with React, TypeScript, Redux Toolkit Query, and Tailwind CSS.

![MAS'S RECIPES](https://img.shields.io/badge/MAS'S-RECIPES-22c55e?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript)
![Redux](https://img.shields.io/badge/Redux_Toolkit-2.0-764ABC?style=for-the-badge&logo=redux)

## 🌟 Features

### User Features
- 🔐 **Authentication System** - Secure login and registration
- 👤 **User Profiles** - Personal profiles with avatars
- 🔍 **Recipe Search** - Real-time search with debouncing
- 📖 **Recipe Browsing** - Paginated recipe listings with sorting
- 🏷️ **Tag Filtering** - Filter recipes by tags and meal types
- ⭐ **Recipe Details** - Comprehensive recipe information
- ✏️ **Recipe Management** - Create, edit, and delete recipes (authenticated users)

### Admin Features
- 👥 **User Management** - Full CRUD operations on users
- 📊 **Activity Dashboard** - Track all system activities
- 🍽️ **Recipe Oversight** - Manage all recipes in the system
- 📈 **Analytics** - View system statistics and usage

### Technical Features
- ⚡ **Redux Toolkit Query** - Efficient data fetching and caching
- 🎨 **Tailwind CSS** - Beautiful, responsive design
- 🔔 **Toast Notifications** - Real-time user feedback with Sonner
- 💾 **Local Storage** - Persistent user sessions and data
- 🛣️ **React Router** - Seamless navigation
- 🎯 **Path Aliases** - Clean import statements
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Professional UI** - Clean green, black, and white color scheme

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Modern web browser

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd mas-recipes
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start development server**
```bash
npm run dev
# or
yarn dev
```

4. **Build for production**
```bash
npm run build
# or
yarn build
```

5. **Preview production build**
```bash
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
mas-recipes/
├── src/
│   ├── app/                    # Redux store configuration
│   │   ├── store.ts           # Store setup
│   │   ├── hooks.ts           # Typed Redux hooks
│   │   └── apiSlice.ts        # RTK Query base API
│   ├── features/              # Feature-based modules
│   │   ├── auth/             # Authentication
│   │   │   ├── authApi.ts    # Auth API endpoints
│   │   │   ├── authSlice.ts  # Auth state management
│   │   │   ├── Login.tsx     # Login page
│   │   │   ├── Register.tsx  # Registration page
│   │   │   └── ProtectedRoute.tsx
│   │   ├── recipes/          # Recipe management
│   │   │   ├── recipesApi.ts
│   │   │   ├── RecipeCard.tsx
│   │   │   ├── RecipeDetail.tsx
│   │   │   ├── RecipeList.tsx
│   │   │   └── RecipeForm.tsx
│   │   ├── user/            # User management
│   │   │   ├── userApi.ts
│   │   │   ├── UserProfile.tsx
│   │   │   └── UserAvatar.tsx
│   │   └── admin/           # Admin features
│   │       ├── Dashboard.tsx
│   │       ├── UserManagement.tsx
│   │       ├── RecipeManagement.tsx
│   │       └── ActivityLog.tsx
│   ├── components/           # Reusable components
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── ui/              # UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Modal.tsx
│   │   └── common/          # Common components
│   │       ├── SearchBar.tsx
│   │       ├── Pagination.tsx
│   │       └── Loader.tsx
│   ├── pages/               # Page components
│   │   ├── LandingPage.tsx
│   │   ├── RecipesPage.tsx
│   │   └── NotFound.tsx
│   ├── utils/              # Utility functions
│   │   ├── constants.ts    # App constants
│   │   ├── helpers.ts      # Helper functions
│   │   ├── validation.ts   # Form validation
│   │   └── storage.ts      # Local storage utilities
│   ├── types/             # TypeScript types
│   │   ├── recipe.types.ts
│   │   ├── user.types.ts
│   │   └── api.types.ts
│   ├── styles/           # Global styles
│   │   └── globals.css
│   ├── App.tsx          # Main App component
│   └── main.tsx         # Entry point
├── public/             # Static assets
├── .env               # Environment variables
├── index.html        # HTML template
├── package.json     # Dependencies
├── tailwind.config.js # Tailwind configuration
├── tsconfig.json     # TypeScript configuration
├── vite.config.ts    # Vite configuration
└── README.md         # This file
```

## 🔌 API Integration

The project uses the [DummyJSON API](https://dummyjson.com/docs) for all data operations:

### Recipes Endpoints
- `GET /recipes` - Get all recipes
- `GET /recipes/{id}` - Get single recipe
- `GET /recipes/search?q={query}` - Search recipes
- `GET /recipes/tag/{tag}` - Filter by tag
- `GET /recipes/meal-type/{type}` - Filter by meal type
- `POST /recipes/add` - Create recipe
- `PUT /recipes/{id}` - Update recipe
- `DELETE /recipes/{id}` - Delete recipe

### Authentication Endpoints
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user
- `POST /auth/refresh` - Refresh token

### Users Endpoints
- `GET /users` - Get all users
- `GET /users/{id}` - Get user by ID
- `GET /users/search?q={query}` - Search users
- `POST /users/add` - Create user
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user

## 🔐 Authentication

### Demo Credentials

**Admin Account:**
- Username: `emilys`
- Password: `emilyspass`

**Regular User:**
- Username: `michaelw`
- Password: `michaelwpass`

You can also create new accounts via the registration page. All registered users are stored in local storage.

## 🎨 Color Scheme

The application uses a professional green color palette:

- **Primary Green**: `#22c55e` (primary-600)
- **Lighter Green**: `#86efac` (primary-300)
- **Darker Green**: `#15803d` (primary-700)
- **Black**: `#000000`
- **White**: `#ffffff`
- **Gray Shades**: Various gray tones for text and backgrounds

## 🛠️ Technologies Used

- **Frontend Framework**: React 18.2
- **Language**: TypeScript 5.2
- **State Management**: Redux Toolkit 2.0
- **Data Fetching**: RTK Query
- **Routing**: React Router DOM 6.21
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Build Tool**: Vite 5.0
- **API**: DummyJSON REST API

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

## 🌐 Deployment

The project can be deployed to various platforms:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the `dist` folder
```

### GitHub Pages
```bash
npm run build
# Deploy the `dist` folder to gh-pages branch
```

## 🔒 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://dummyjson.com
```

## 📝 Features Implementation Checklist

- ✅ Landing Page with Hero Section
- ✅ Recipe Listing with Pagination
- ✅ Recipe Search Functionality
- ✅ Recipe Sorting (by name, rating, calories, time)
- ✅ Recipe Filtering (by tags, meal type)
- ✅ User Authentication (Login/Register)
- ✅ User Profile with Avatar
- ✅ Protected Routes
- ✅ Recipe CRUD Operations
- ✅ Admin Dashboard
- ✅ User Management (Admin)
- ✅ Activity Logging
- ✅ Toast Notifications
- ✅ Local Storage Persistence
- ✅ Responsive Design
- ✅ Path Aliases
- ✅ Form Validation
- ✅ Error Handling

## 🐛 Known Issues & Future Improvements

### Known Issues
- DummyJSON API doesn't persist changes (all POST/PUT/DELETE return mock responses)
- Registration is simulated (uses local storage)

### Future Improvements
- Add favorites/bookmarks functionality
- Implement recipe ratings and reviews
- Add shopping list feature
- Include nutritional information
- Add recipe sharing functionality
- Implement dark mode
- Add recipe printing feature
- Include advanced filtering options

## 👥 User Roles

### Guest Users
- View recipes
- Search and filter recipes
- View recipe details

### Authenticated Users
- All guest features
- Create new recipes
- Edit own recipes
- Delete own recipes
- View personal dashboard

### Admin Users
- All authenticated user features
- Manage all recipes
- Manage all users
- View activity logs
- Access admin dashboard

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is created for educational purposes as part of an assignment.

## 👨‍💻 Author

**MAS**
- Recipe API Integration Project
- Built with ❤️ using React, TypeScript, and Redux Toolkit Query

## 📞 Support

For support, email your.email@example.com or open an issue in the repository.

---

**Note**: This project uses the DummyJSON API for demonstration purposes. In a production environment, you would connect to a real backend API with proper authentication and data persistence.

## 🎯 Assignment Requirements Met

✅ Landing Page with Hero and Recipes Section
✅ Recipe API Integration (https://dummyjson.com/recipes)
✅ Pagination and Search Functionality
✅ Sorting using sortBy and order parameters
✅ Dashboard with CRUD operations
✅ Authentication (https://dummyjson.com/auth/login)
✅ User Profile Display (https://dummyjson.com/auth/me)
✅ Redux Toolkit Query for all API integrations
✅ Path Aliases for imports
✅ Clear and organized project structure
✅ Comprehensive README
✅ Ready for deployment

---

**Built with precision and care for the Recipe API Integration assignment** 🚀
"# Recipe-API-Integration-project" 
