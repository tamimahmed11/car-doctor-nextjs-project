# Car Doctor Pro

A modern, full-stack car service booking platform built with Next.js. Car Doctor Pro enables users to browse, book, and manage car maintenance and repair services with an intuitive interface and secure authentication.

## Features

- **Service Browsing**: Explore a wide range of car maintenance and repair services
- **User Authentication**: Secure sign-up and login with NextAuth integration
- **Service Booking**: Easy-to-use checkout and booking system
- **My Bookings**: Track and manage all your service bookings
- **Booking Updates**: Modify existing bookings as needed
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS and DaisyUI
- **Real-time Notifications**: Toast notifications for user feedback

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Tailwind component library
- **React Icons** - Icon library

### Backend
- **Next.js API Routes** - Serverless backend functions
- **MongoDB** - NoSQL database for data storage
- **NextAuth.js** - Authentication and authorization

### Libraries & Tools
- **Axios** - HTTP client
- **bcrypt** - Password hashing
- **React Toastify** - Toast notifications
- **ESLint** - Code linting

## Getting Started

### Prerequisites
- Node.js 18+ and npm (or yarn/pnpm)
- MongoDB database (local or cloud)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Car_Doctor_Pro
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory with the following variables:
```bash
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── auth/[...nextauth]   # Authentication endpoints
│   │   └── ...                  # Other API endpoints
│   ├── checkout/[id]/           # Checkout page
│   ├── login/                   # Login page
│   ├── my-bookings/             # User bookings management
│   ├── services/[id]/           # Service details page
│   └── signup/                  # Sign up page
├── components/                   # Reusable React components
│   ├── cards/                   # Card components
│   ├── Homepage/                # Homepage sections
│   └── shared/                  # Shared components
├── lib/                         # Utility functions
│   ├── connectDB.js            # MongoDB connection
│   └── services.js             # Service utilities
├── services/                    # Business logic
│   ├── AuthProvider.jsx        # Auth context provider
│   └── getServices.js          # Service fetching logic
└── middleware.js                # Next.js middleware
```

## Key Pages & Features

### Authentication
- **Sign Up** (`/signup`) - Create a new account
- **Login** (`/login`) - Authenticate existing users
- **Social Sign In** - OAuth authentication support

### Services
- **Services List** (`/`) - Browse all available services
- **Service Details** (`/services/[id]`) - View detailed information about a service
- **Service API** - RESTful endpoints to fetch services

### Bookings
- **Checkout** (`/checkout/[id]`) - Book a service
- **My Bookings** (`/my-bookings`) - View and manage your bookings
- **Update Booking** (`/my-bookings/update/[id]`) - Modify existing bookings

## Environment Variables

Ensure the following environment variables are set in `.env.local`:

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `NEXTAUTH_SECRET` | Secret key for NextAuth (generate with `openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Application URL (default: http://localhost:3000) |

## Deployment

### Deploy on Vercel

The easiest way to deploy Car Doctor Pro is using [Vercel](https://vercel.com):

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Click "Deploy"

[Learn more about deploying Next.js on Vercel](https://nextjs.org/docs/deployment)

### Deploy Elsewhere

The app can be deployed to any platform that supports Node.js:
- **AWS** - Using Amplify or EC2
- **Heroku** - Using Heroku CLI
- **DigitalOcean** - Using App Platform
- **Docker** - Containerize and deploy

Build the production bundle:
```bash
npm run build
npm start
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

Built with ❤️ using Next.js and modern web technologies.
