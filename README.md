# MarketApp - A Manifest-Powered Marketplace

This is a full-stack marketplace application built entirely on React and Manifest. It provides a platform for vendors to list and manage their products.

## Features

- **User Authentication**: Secure sign-up and login for vendors and customers.
- **Product Management**: Full CRUD (Create, Read, Update, Delete) functionality for products.
- **Vendor Ownership**: Products are tied to the vendor who created them.
- **Categorization**: Products can be organized into categories.
- **Admin Panel**: A complete, auto-generated admin interface for managing users, products, categories, and more.
- **Real-time Connectivity Status**: A visual indicator shows the status of the backend connection.

## Getting Started

This application is designed to be deployed on the Manifest platform. Once deployed, the application will be live and ready to use.

### Running Locally

1.  **Install Dependencies**: `npm install`
2.  **Start the Manifest Backend**: Follow the Manifest CLI instructions to run your backend locally.
3.  **Start the React Frontend**: `npm run dev`
4.  Open your browser to the provided local URL (usually `http://localhost:5173`).

### Accessing the App

-   **Frontend**: Navigate to the application's main URL.
-   **Admin Panel**: Access the admin interface at `/admin`. Log in with the default credentials:
    -   **Email**: `admin@manifest.build`
    -   **Password**: `admin`

### Demo User

For quick access to the dashboard, you can use the pre-filled demo vendor credentials on the landing page:
- **Email**: `vendor@example.com`
- **Password**: `password`

*(Note: You may need to create this user in the Admin Panel first for the demo login to work.)*