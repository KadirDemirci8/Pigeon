
# Pigeon

**Connect, share, and explore.**

Pigeon is a full-stack social networking platform built with ASP.NET Core, React, Entity Framework Core, and SQL Server.

The application combines REST API architecture, secure authentication, relational data management, social networking functionality, persistent media storage, and cloud deployment on Microsoft Azure.

## Live Demo

**[Launch Pigeon](https://pigeon-social-b9fvangseeb4ajfj.northeurope-01.azurewebsites.net)**

> The application runs on Azure free-tier infrastructure. Initial requests after extended periods of inactivity may experience cold-start delays.

## Technology Stack

| Category | Technology |
| --- | --- |
| Backend | C#, ASP.NET Core Web API (.NET 10) |
| ORM | Entity Framework Core 10 |
| Database | Microsoft SQL Server |
| Frontend | React 19, JavaScript |
| Routing | React Router 7 |
| HTTP Client | Axios |
| Build Tool | Vite 8 |
| Styling | CSS |
| Authentication | JWT Bearer Authentication |
| Image Processing | SixLabors.ImageSharp |
| Cloud Hosting | Azure App Service (Linux) |
| Cloud Database | Azure SQL Database Serverless |
| Version Control | Git, GitHub |

## Screenshots

### Authentication

| Login | Registration |
| --- | --- |
| ![Login](docs/screenshots/login.png) | ![Registration](docs/screenshots/register.png) |

### Home Feed

![Home Feed](docs/screenshots/home.png)

### User Profile

![User Profile](docs/screenshots/profile.png)

### Notifications

![Notifications](docs/screenshots/notifications.png)

## Core Features

### Authentication and User Management

- User registration and authentication
- JWT-based session management
- Secure password hashing
- HttpOnly cookie-based authentication
- Protected routes and API endpoints
- Session expiration handling
- Unique usernames
- Customizable user profiles
- Profile image uploads

### Content Management

- Text and image-based posts
- Multiple image uploads
- Post editing with a 60-minute editing window
- Soft deletion of posts
- Individual post detail pages
- Shareable post URLs
- Image processing and persistent storage

### Social Networking

- Follow and unfollow functionality
- Followers and following counters
- Post likes
- Comments and replies
- Comment likes
- Reposts and quote posts
- Bookmarks
- User search and discovery
- For You and Following feeds
- User recommendations

### Notifications

- Follow notifications
- Like notifications
- Comment and reply notifications
- Read and unread states
- Unread notification counters
- Bulk notification read functionality

### User Experience

- Custom visual identity
- Responsive desktop and mobile layouts
- Component-based frontend architecture
- Interactive content composer
- Dynamic navigation
- Loading states and error handling

## System Architecture

Pigeon follows a client-server architecture with a React frontend and an ASP.NET Core REST API.

Entity Framework Core manages relational database access, while a dedicated upload storage service handles media persistence.

In production, the frontend and backend are hosted together on Azure App Service, enabling same-origin communication.

```mermaid
flowchart TD
    A[Client Browser] -->|HTTPS| B[Azure App Service]
    B --> C[React Frontend]
    C -->|REST API| D[ASP.NET Core Web API]
    D --> E[Authentication and Authorization]
    D --> F[Entity Framework Core]
    F --> G[(Azure SQL Database)]
    D --> H[Upload Storage Service]
    H --> I[Persistent Media Storage]
```

## Backend Engineering

The backend incorporates the following engineering practices:

- RESTful API design
- Dependency injection
- Data Transfer Objects (DTOs)
- Asynchronous database operations
- Server-side input validation
- Entity relationships and database migrations
- Ownership-based authorization
- Global query filters for soft deletion
- Transaction management
- Database connection resiliency
- Environment-specific configuration
- Centralized media storage management
- Structured HTTP error responses

### Database Design

The relational data model supports the following primary entities:

- Users
- Posts
- Post Images
- Comments
- Likes
- Comment Likes
- Follows
- Bookmarks
- Reposts
- Notifications

Database schema changes are managed through Entity Framework Core migrations.

Development and production environments use independent databases, preventing local development data from affecting the deployed application.

### Transaction Management and Resilience

Database transactions are used to maintain consistency between related operations, including comment creation and notification generation.

Transient SQL connection failures are handled through Entity Framework Core execution strategies and retry policies.

A fresh database context is created for each retry of the explicit comment transaction.

### Media Storage

Image uploads are managed through a dedicated storage service with environment-specific configuration.

Development uploads are stored locally, while production uploads are stored in persistent Azure App Service storage outside the application deployment directory.

This separation allows application restarts and deployment operations to be managed independently from uploaded media.

## Security

The application implements multiple layers of authentication and authorization.

| Security Mechanism | Implementation |
| --- | --- |
| Password Protection | Password hashing |
| Authentication | JWT Bearer Authentication |
| Token Storage | HttpOnly cookies |
| Transport Security | HTTPS and Secure cookies |
| Cookie Policy | SameSite configuration |
| CSRF Protection | Server-side antiforgery token validation |
| Authorization | Resource ownership validation |
| API Access | Protected endpoints |
| Input Validation | Server-side request validation |
| Database Access | Restricted application database permissions |
| Network Access | Azure SQL firewall configuration |
| Secret Management | Environment configuration and .NET User Secrets |

Sensitive credentials, signing keys, license files, and user-uploaded media are excluded from source control.

Production secrets are managed through Azure application settings.

## API Behavior

The API uses HTTP status codes to communicate request outcomes.

| Status Code | Description |
| --- | --- |
| 200 OK | Successful request |
| 400 Bad Request | Invalid input or antiforgery validation failure |
| 401 Unauthorized | Missing or invalid authentication |
| 403 Forbidden | Insufficient authorization |
| 404 Not Found | Resource or endpoint not found |

Unknown API routes return structured JSON error responses instead of frontend HTML.

## Project Structure

```text
Pigeon/
├── backend/
│   └── Pigeon/
│       └── Pigeon.Api/
│           ├── Controllers/
│           ├── Services/
│           ├── Program.cs
│           ├── Pigeon.Api.csproj
│           └── appsettings.json
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md
```

## Local Development

### Prerequisites

- .NET 10 SDK
- Node.js compatible with Vite 8
- npm
- Microsoft SQL Server
- Git
- Entity Framework Core CLI tools

### Clone the Repository

```bash
git clone https://github.com/KadirDemirci8/Pigeon.git
cd Pigeon
```

### Backend Configuration

Navigate to the API project:

```bash
cd backend/Pigeon/Pigeon.Api
dotnet restore
```

Configure the database connection and JWT signing key using .NET User Secrets:

```bash
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "YOUR_CONNECTION_STRING"

dotnet user-secrets set "Jwt:Key" "YOUR_SECURE_SIGNING_KEY"
```

Use a cryptographically secure random signing key. Never commit credentials or signing keys to source control.

Ensure the development CORS configuration allows the frontend origin.

### Database Setup

Install the Entity Framework Core CLI if necessary:

```bash
dotnet tool install --global dotnet-ef --version 10.0.14
```

Apply database migrations:

```bash
dotnet ef database update
```

### Run the Backend

Trust the local HTTPS development certificate if required:

```bash
dotnet dev-certs https --trust
```

Run the API:

```bash
dotnet run
```

Expected development API URL:

```text
https://localhost:7151
```

Use the HTTPS launch profile or adjust the frontend API URL if the configured port differs.

### Run the Frontend

Open a separate terminal from the repository root:

```bash
cd frontend
npm install
npm run dev
```

Frontend development URL:

```text
http://localhost:5173
```

The development API URL is configured through `.env.development`:

```env
VITE_API_BASE_URL=https://localhost:7151
```

On Windows, `npm.cmd` can be used if PowerShell execution policies restrict npm scripts.

### Image Processing License

The application uses SixLabors.ImageSharp for image processing.

Developers must comply with the applicable SixLabors licensing requirements. A required license file or license configuration must be obtained independently.

License files are not included in the repository or published application package.

## Cloud Deployment

Pigeon is deployed on Microsoft Azure using a Linux-based App Service and Azure SQL Database.

### Infrastructure

| Component | Configuration |
| --- | --- |
| Application Hosting | Azure App Service |
| Runtime | .NET 10 |
| Operating System | Linux |
| Database | Azure SQL Database Serverless |
| Media Storage | Persistent App Service storage |
| Communication | HTTPS |
| Application Configuration | Azure environment settings |

### Deployment Workflow

1. Build the React frontend.
2. Copy compiled frontend assets into the backend wwwroot directory.
3. Publish the ASP.NET Core application in Release configuration.
4. Apply database migrations to Azure SQL.
5. Configure production environment variables and secrets.
6. Package the application using Linux-compatible archive paths.
7. Deploy the application through Azure deployment tools.
8. Perform production verification and security testing.

The production frontend communicates with the backend using same-origin API requests.

### Production Configuration

The deployment uses environment-specific configuration keys:

```text
ConnectionStrings__DefaultConnection
Jwt__Key
Storage__UploadsPath
ASPNETCORE_FORWARDEDHEADERS_ENABLED
```

Actual configuration values and credentials are managed outside source control.

## Testing and Validation

The application has been manually validated in both local development and deployed Azure environments.

| Test Category | Result |
| --- | --- |
| Registration and authentication | Passed |
| Profile management | Passed |
| Post creation and editing | Passed |
| Image uploads | Passed |
| Social interactions | Passed |
| Comments and replies | Passed |
| Notifications | Passed |
| Bookmarks and reposts | Passed |
| Session management | Passed |
| Unauthorized API access | Passed |
| Cookie security attributes | Passed |
| Missing CSRF token rejection | Passed |
| Invalid CSRF token rejection | Passed |
| Unauthorized post deletion | Passed |
| Unknown API route handling | Passed |
| Application restart recovery | Passed |
| Database persistence after restart | Passed |
| Uploaded media persistence after restart | Passed |

Production validation included multiple user accounts, direct API requests, browser developer tools, and Azure application restart testing.

These results represent targeted manual validation rather than a comprehensive automated test suite or independent security audit.

## Engineering Trade-offs and Current Limitations

### Cloud Cold Starts

The current deployment uses cost-efficient Azure infrastructure.

Application inactivity may result in App Service cold starts and Azure SQL Serverless resume delays.

Once the infrastructure is active, normal application interactions are significantly faster.

### Transaction Idempotency

Database retry strategies improve resilience against transient connection failures.

However, a connection failure during transaction commit may leave the final transaction outcome unknown.

The current implementation does not provide complete idempotency guarantees for this failure scenario. Duplicate comment creation remains a potential risk.

### Session Management

Authentication currently uses time-limited JWT sessions.

Expired sessions require users to authenticate again. Automatic token renewal is not currently implemented.

### Testing

The current version has undergone manual functional and security validation.

Automated integration testing, load testing, and comprehensive failure-injection testing remain future engineering improvements.

## Future Improvements

- Idempotent write operations
- Automated unit and integration tests
- CI/CD deployment pipelines
- Improved session renewal mechanisms
- Cloud startup performance optimization
- Real-time notifications
- Distributed media storage
- Application observability and telemetry
- Performance and load testing
- Additional production security hardening

## Project Status

**Version 1.0 — Deployed and manually validated**

The application is available through its live Azure deployment.

## Author

**Kadir Demirci**

.NET and React Developer

[GitHub Profile](https://github.com/KadirDemirci8)
