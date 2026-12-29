# LadyCare - Skin & Body Clinic Management System

A comprehensive clinic management platform with patient, doctor, and admin portals for appointment booking, service management, and clinic operations.

## Project Structure

```
ladycare-clinic/
├── frontend/          # React + TypeScript + Tailwind CSS
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── App.tsx        # Main app router
│   │   ├── main.tsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── tailwind.config.js
└── backend/           # NestJS + MongoDB (Coming Soon)
```

## Frontend Features

### Pages Implemented

1. **Home Page** - Landing page with hero section, features, and CTA
2. **Login Page** - Three-role authentication (Patient, Doctor, Admin)
3. **Doctors Page** - Browse all specialists with consultation fees
4. **Services Page** - Service management and pricing
5. **Patient Dashboard** - Book appointments, manage profile
6. **Doctor Dashboard** - View services and appointments
7. **Admin Dashboard** - System overview and management

### Components

- **Navbar** - Navigation bar with responsive mobile menu
- Reusable card components
- Form inputs with consistent styling
- Tables for data management
- Status badges and buttons

### Design System

- **Colors:**
  - Primary: #8B6F47 (Warm brown)
  - Secondary: #1E6FA0 (Clinical blue)
  - Background: #F5F5F5 (Light gray)
  - Text: #171717 (Dark)
  - Muted: #666666 (Gray)

- **Typography:** Inter font family with 400, 500, 600, 700 weights
- **Spacing:** Tailwind CSS grid system with responsive breakpoints
- **Components:** Cards, buttons, inputs, tables, badges

## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- Git

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

The app will start at `http://localhost:3000` (or as configured in vite.config.ts)

## Available Routes

- `/` - Home page
- `/login` - Authentication
- `/doctors` - Doctor directory
- `/services` - Services listing
- `/patient-dashboard` - Patient portal
- `/doctor-dashboard` - Doctor portal
- `/admin-dashboard` - Admin portal

## Technology Stack

### Frontend
- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **HTTP Client:** Fetch API (ready for Axios/Tanstack Query integration)

### Backend (Planned)
- **Framework:** NestJS
- **Database:** MongoDB
- **Authentication:** JWT
- **API:** RESTful

## Features Status

✅ **Completed:**
- All pages and layouts
- Component architecture
- Responsive design
- CSS styling and theming
- Role-based UI rendering
- Form elements and validation structure
- Navigation and routing
- Production build optimization

🔄 **In Progress:**
- UI refinement and testing
- Responsive testing on all devices
- Design quality review

⏳ **Pending Backend Integration:**
- API endpoints for authentication
- Appointment booking API
- Doctor and patient data endpoints
- Service management API
- Admin dashboard data
- Database schemas and models

## Mock Data

Currently using mock data for:
- Doctor profiles with consultation fees
- Services and pricing
- Dashboard statistics
- Appointment information

All will be replaced with real API calls once backend is ready.

## Styling

The project uses Tailwind CSS with custom theme extensions defined in `tailwind.config.js`:

- Custom color palette matching LadyCare brand
- Font family configuration for Inter
- Responsive breakpoints (mobile-first approach)
- Utility classes for reusable component styles

## Code Quality

- TypeScript strict mode disabled for flexibility
- Clean, organized component structure
- Reusable hooks and utilities (ready to be added)
- Consistent naming conventions
- Modular page and component organization

## Responsive Design

- Mobile-first approach
- Breakpoints:
  - Mobile: 0px (default)
  - Small: 640px
  - Medium: 768px
  - Large: 1024px
  - XL: 1280px
  - 2XL: 1536px

## Testing

Currently frontend has mock data and local state management.
Once backend is ready:
- Add unit tests with Vitest
- Add integration tests
- Add E2E tests with Playwright/Cypress

## Deployment

The build output in the `dist/` folder is production-ready and can be deployed to:
- Vercel (recommended for Next.js-like SSG)
- Netlify
- AWS S3 + CloudFront
- Docker containers
- Any static hosting service

## Next Steps

1. ✅ Frontend UI complete - awaiting approval
2. ⏳ Backend development (NestJS + MongoDB)
3. 🔄 API integration
4. 🔄 Database setup
5. 🔄 Authentication implementation
6. 🔄 Appointment booking system
7. 🔄 Testing and QA
8. 🔄 Deployment

## Author

Built with ❤️ for LadyCare Clinic

---

**Status:** Frontend complete and ready for review.  
**Next Phase:** Backend development and API integration.
