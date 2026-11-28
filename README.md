# DevTrack – Project & Task Management System

DevTrack is a full-stack project and task management application that helps users organize projects, manage tasks, track progress, and monitor deadlines through a centralized dashboard.

The application supports multiple users, with each user having access only to their own projects and tasks.

## Features

### Authentication
- User registration and login
- JWT-based authentication using secure HTTP-only cookies
- CSRF protection for state-changing requests
- Protected application routes
- User-specific data access

### Project Management
- Create, view, update, and delete projects
- Set project descriptions and deadlines
- View project-specific tasks
- Track project completion progress

### Task Management
- Create, update, and delete tasks
- Assign task priorities: Low, Medium, and High
- Manage task statuses: Todo, In Progress, and Completed
- Set task due dates
- Search and filter tasks
- Sort and paginate task results

### Dashboard
- Overview of projects and tasks
- Task status statistics
- Overdue task tracking
- Project-wise progress indicators

### Kanban Board
- View tasks across all projects
- Organize tasks by status
- Update task status
- Filter tasks by priority and search

## Technology Stack

### Backend
- C#
- ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- SQL Server
- ASP.NET Core Identity
- JWT Authentication

### Frontend
- React
- TypeScript
- Vite
- Axios
- React Router
- Lucide React

## Architecture

The application follows a client-server architecture.

- **Frontend:** React application responsible for the user interface and API communication.
- **Backend:** ASP.NET Core Web API responsible for business logic, authentication, authorization, and data processing.
- **Database:** SQL Server stores user accounts, projects, and tasks.
- **ORM:** Entity Framework Core manages database operations.

## Getting Started

### Prerequisites

- .NET 10 SDK
- SQL Server
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/DevTrack.git
cd DevTrack
```

### 2. Configure the backend

Navigate to the API directory:

```bash
cd DevTrack.API
```

Update the database connection string in `appsettings.json` to match your SQL Server configuration.

Initialize User Secrets:

```bash
dotnet user-secrets init
```

Configure JWT settings:

```bash
dotnet user-secrets set "Jwt:Key" "YOUR_SECURE_SECRET_KEY"
dotnet user-secrets set "Jwt:Issuer" "DevTrack.API"
dotnet user-secrets set "Jwt:Audience" "DevTrack.Client"
```

Restore dependencies and apply database migrations:

```bash
dotnet restore
dotnet ef database update
```

Run the backend:

```bash
dotnet run --launch-profile https
```

### 3. Configure the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd DevTrack.Client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

## Project Structure

```text
DevTrack/
│
├── DevTrack.API/
│   ├── Controllers/
│   ├── Data/
│   ├── DTOs/
│   ├── Models/
│   ├── Services/
│   ├── Migrations/
│   └── Program.cs
│
├── DevTrack.Client/
│   └── src/
│       ├── components/
│       ├── contexts/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       ├── types/
│       ├── App.tsx
│       └── main.tsx
│
└── README.md
```

## Future Improvements

- Refresh token authentication
- Improved dashboard visualizations
- Responsive UI refinements

## License

This project is developed for learning and portfolio purposes.