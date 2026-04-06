📚 Book Browser – Assignment 5 (Angular Development)

🎯 Project Overview

Book Browser is a full-stack Angular application that allows users to:

Browse a catalog of books
View detailed book information
Perform CRUD operations (admin-only)
Securely authenticate and manage accounts

This project was built for Assignment 5, focusing on professional architecture, unit testing, frontend-backend integration, and performance optimization.

🏗️ Application Structure
 Layer	Description

1 Components	LoginComponent, RegisterComponent, BookBrowserComponent, BookDetailComponent,and  AdminDashboardComponent
2 Services	AuthService (authentication), BookService (API requests)
3 Pipes	SummaryPipe (truncate long descriptions)
4 Guards	AuthGuard (protect routes), AdminGuard (admin-only access)
5 Routing	app.routes.ts with lazy-loaded book detail routes and role-based access

Backend (PHP + MySQL)

1 APIs: register.php, login.php, add_book.php, update_book.php, delete_book.php
2 Database Tables: users (username, email, hashed password, role), books (id, title, author, description, image_url)
3 Security: Prepared statements to prevent SQL injection, password hashing with BCRYPT
4 CORS: Configured to allow frontend access from Angular server

🔄 Frontend-Backend Flow

1 Angular HttpClient sends requests to PHP APIs.
2 PHP processes requests, interacts with MySQL, and returns JSON responses.
3 Guards check user roles before navigating.
4 Components render updated data dynamically.

🧪 Unit Testing Strategy

Unit Type	Example	Purpose
1 Component	LoginComponent	Validate UI response to authentication errors
2 Service	BookService	Test GET/POST requests using provideHttpClientTesting with mock data
3 Pipe	SummaryPipe	Ensure long book descriptions are truncated correctly

Run tests:

ng test

 Performance Optimizations

1 Lazy Loading: loadComponent for Book Details reduces initial bundle size
2 Modern Control Flow: Migrated from *ngIf to @if for better template 
type-checking
3 Production Build: Minification, tree-shaking, and AOT compilation

ng build --configuration production

🤖 AI Usage

AI (ChatGPT) was used as a support resource to:

Clarify Angular concepts (components, services, routing)
Debug TypeScript and PHP errors
Suggest code structure and optimization strategies

All final implementations, testing, and decisions were performed manually to ensure full understanding of the application.

🛠️ Tech Stack
1 Frontend: Angular 21 (Standalone Components, TypeScript)
2 Backend: PHP 8.2 + MySQL 8.0
3 Testing: Vitest
4 Environment: VS Code, Node.js, macOS Silicon
Reference: Bampakos, A. (2025). Learning Angular, 5th Edition

🧭 How to Run the Application

Clone the repository and install dependencies:
npm install
Run Angular frontend:
ng serve

1 Start PHP backend (e.g., XAMPP, MAMP) and connect to MySQL.
2 Postman was used to verify backend API endpoints independently:
Tested POST /register and POST /login endpoints
Verified CRUD operations for books (GET, POST, PUT, DELETE)
Confirmed proper JSON responses before integrating with Angular
3 Access the app at http://localhost:4200.
Register a new user or log in with admin credentials.
Browse books, view details, or manage books (admin-only).

✅ Key Features

1 Full frontend-backend integration
2 Authentication & role-based access
3 Dynamic book details routes
4 CRUD operations for admin users
5 Unit testing with Vitest
6 Production-ready performance optimizations
7 Reusable, modular Angular architecture
