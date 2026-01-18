# MAS'S RECIPES

A full-stack recipe management platform with real-time search, authentication, and admin controls.

## Features

**For Users:**
- Search through 50+ recipes with instant results
- Filter by meal type (breakfast, lunch, dinner, snacks)
- Sort by prep time, calories, or rating
- Save favorites to your profile
- Create and share your own recipes

**For Admins:**
- Complete user management system
- Recipe moderation tools
- Activity tracking and logs
- System analytics

**Technical:**
- Built with Redux Toolkit Query for optimized data fetching
- Real-time search with debouncing
- JWT-based authentication
- Persistent sessions via localStorage
- Fully responsive design

---

## Quick Start

```bash
# Clone the repo
git clone https://github.com/munezeromas/Recipe-API-Integration-project.git
cd Recipe-API-Integration-project

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to view the app.

---

## Test Accounts

**Admin Access:**
```
Username: emilys
Password: emilyspass
```

**Regular User:**
```
Username: michaelw
Password: michaelwpass
```

You can also create a new account through the registration page.

---

## Project Structure

```
src/
├── app/                   # Redux store & API configuration
├── features/
│   ├── auth/             # Authentication (login, register, protected routes)
│   ├── recipes/          # Recipe CRUD, search, and filtering
│   ├── user/             # User profiles and avatars
│   └── admin/            # Admin dashboard and management tools
├── components/
│   ├── layout/           # Header, footer, sidebar
│   ├── ui/               # Reusable UI components (buttons, inputs, cards)
│   └── common/           # Shared components (search, pagination, loaders)
├── pages/                # Top-level page components
├── utils/                # Helper functions, validation, constants
└── types/                # TypeScript type definitions
```

---

## Tech Stack

- [React](https://reactjs.org/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [RTK Query](https://redux-toolkit.js.org/rtk-query/overview) - Data fetching and caching
- [React Router](https://reactrouter.com/) - Client-side routing
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Vite](https://vitejs.dev/) - Build tool and dev server
- [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
- [Lucide React](https://lucide.dev/) - Icon library
- [DummyJSON](https://dummyjson.com/) - REST API backend

---

## API Reference

Using [DummyJSON](https://dummyjson.com/docs) for all data operations:

**Recipes**
```bash
GET    /recipes              # Get all recipes
GET    /recipes/{id}         # Get single recipe
GET    /recipes/search       # Search recipes (?q=query)
GET    /recipes/tag/{tag}    # Filter by tag
POST   /recipes/add          # Create new recipe
PUT    /recipes/{id}         # Update recipe
DELETE /recipes/{id}         # Delete recipe
```

**Authentication**
```bash
POST   /auth/login           # Login user
GET    /auth/me              # Get current user
POST   /auth/refresh         # Refresh token
```

**Users**
```bash
GET    /users                # Get all users
GET    /users/{id}           # Get user by ID
GET    /users/search         # Search users (?q=query)
POST   /users/add            # Create user
PUT    /users/{id}           # Update user
DELETE /users/{id}           # Delete user
```

---

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

### Netlify

1. Build the project:
```bash
npm run build
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://dummyjson.com
```

## Color Scheme

The app uses a professional green color palette:

- Primary Green: `#22c55e`
- Light Green: `#86efac`
- Dark Green: `#15803d`
- Black: `#000000`
- White: `#ffffff`
- Gray shades for text and backgrounds

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Known Limitations

**DummyJSON API Constraints:**
- POST/PUT/DELETE operations return mock responses
- Changes are not persisted on the server
- Registration is simulated using localStorage

**Workarounds:**
- User registration data is stored locally
- Recipe updates are reflected in the Redux cache
- Admin operations show success but don't persist server-side

---

## Roadmap

- [ ] Add favorites/bookmarks functionality
- [ ] Implement user reviews and ratings
- [ ] Create shopping list feature
- [ ] Add nutritional information display
- [ ] Implement recipe sharing via social media
- [ ] Add dark mode support
- [ ] Include recipe printing functionality
- [ ] Advanced filtering options

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Contact

Project Link: [https://github.com/munezeromas/Recipe-API-Integration-project](https://github.com/munezeromas/Recipe-API-Integration-project)

---

## Acknowledgments

- [DummyJSON](https://dummyjson.com/) for providing the free API
- [Tailwind CSS](https://tailwindcss.com/) for the styling framework
- [Redux Toolkit](https://redux-toolkit.js.org/) team for excellent documentation
- [Vite](https://vitejs.dev/) for the blazing fast build tool
- [Lucide](https://lucide.dev/) for the beautiful icon set

---

Built by MAS | 2026
