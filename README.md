# Nemeia.Kanban — Frontend

> Organize your work. Master your time.

Nemeia.Kanban is a modern and intuitive task management application designed to help users organize their activities, manage priorities, and track their progress through a visual Kanban board.

Built with Angular 19 using Standalone Components, the application provides a clean, responsive dark interface focused on simplicity, usability, and productivity.

## Features

- User registration and authentication.
- JWT-based authentication.
- Interactive Kanban board.
- Drag and drop task management.
- Task creation, editing, and deletion.
- Task priorities: Low, Medium, and High.
- Due date management.
- Task progress tracking.
- Toast notifications.
- Reusable UI components.
- Responsive dark mode interface.
- REST API integration.

## Technologies

- Angular 19
- TypeScript
- Angular Signals
- Angular CDK
- Reactive Forms
- RxJS
- SCSS
- Lucide Angular
- JWT Authentication

## Project Structure

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── models/
│   │   ├── services/
│   │   └── validators/
│   ├── shared/
│   │   └── components/
│   ├── layouts/
│   │   ├── auth-layout/
│   │   └── main-layout/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   └── kanban/
│   │       ├── components/
│   │       ├── pages/
│   │       └── services/
│   ├── app.config.ts
│   └── app.routes.ts
├── environments/
├── styles/
└── styles.scss
```

## Architecture

The frontend follows a modular, feature-based architecture using Angular Standalone Components, emphasizing separation of concerns, maintainability, and component reusability.

- **Core:** Authentication, guards, interceptors, models, and services.
- **Shared:** Reusable UI components.
- **Layouts:** Authentication and main application layouts.
- **Features:** Application-specific functionality.
- **Styles:** Global design system, variables, animations, and utilities.

## Getting Started

### Prerequisites

- Node.js 22
- Angular CLI 19
- Nemeia.Kanban Backend API

### Installation

```bash
npm install
```

### Environment Configuration

Configure the backend API URL in `src/environments/environment.development.ts`.

```typescript
export const environment = {
  production: false,
  enableDemoMode: false,
  apiUrl: 'https://localhost:44306/api'
};
```

Adjust the API URL according to your backend configuration.

### Running the Application

```bash
ng serve
```

Open your browser at:

```text
http://localhost:4200
```

### Production Build

```bash
ng build --configuration production
```

## Backend Integration

The application integrates with the Nemeia.Kanban REST API, developed using:

- .NET 10
- Clean Architecture
- Domain-Driven Design
- CQRS and MediatR
- Entity Framework Core
- SQL Server
- JWT Authentication

## Author

**Leonardo da Silva Francisco**

Software Developer | .NET & Angular

---

Developed with passion for software engineering, clean architecture, and modern web development.

**Nemeia.Kanban — Keep it simple. Keep it organized.**
