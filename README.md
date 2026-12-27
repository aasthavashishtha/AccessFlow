# AccessFlow – Enterprise Identity & Access Management Platform

**A backend-driven Identity and Access Management (IAM) platform designed to streamline user access requests, authentication, authorization, and application entitlement management.**

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Framework-black?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" />
  <img src="https://img.shields.io/badge/JWT-Authentication-blue?logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange" />
</p>

---

## Overview

AccessFlow is an Enterprise Identity and Access Management platform built to simplify and structure the process of granting, modifying, and revoking user access across enterprise applications.

In many organizations, User Access Management (UAM) activities involve multiple manual steps, including receiving access requests, validating entitlements, obtaining managerial approvals, provisioning permissions, and maintaining audit records.

AccessFlow aims to bring these activities into a centralized platform through a role-based and workflow-driven architecture.

The platform is being developed with a focus on:

- Secure user authentication and authorization.
- Role-Based Access Control (RBAC).
- Centralized application and entitlement management.
- Access request submission and tracking.
- Manager-based approval workflows.
- Automated provisioning and de-provisioning simulation.
- Auditability and access governance.

## Problem Statement

Traditional access management processes can involve manual request handling, fragmented approval workflows, inconsistent entitlement tracking, and time-consuming provisioning activities.

AccessFlow aims to address these challenges by introducing a centralized system where users can request application access, managers can review requests, and administrators can manage applications and their associated entitlements.

## Key Features

### Implemented

- **User Authentication:** Secure registration and login using password hashing and JWT-based authentication.
- **Password Security:** Passwords are hashed using bcrypt before being stored.
- **Role-Based Access Control:** Separate access permissions for Employee, Manager, and Admin roles.
- **Protected Routes:** JWT authentication middleware validates incoming requests.
- **User Management:** Admin-only access to user listing.
- **Application Management:** Create and retrieve registered applications.
- **Entitlement Management:** Define application-specific permissions with risk classifications.
- **Access Request Management:** Submit Add and Remove access requests.
- **Request History:** Employees can view their own access request history.
- **Manager Assignment:** Access requests are associated with the employee's assigned manager.

### Planned / In Development

- Manager approval and rejection workflow.
- Provisioning and de-provisioning simulation.
- Centralized audit logging.
- Frontend dashboard.
- Automated testing and deployment.

## Architecture

AccessFlow follows a modular backend architecture that separates routes, controllers, middleware, models, and database configuration.

```text
                    AccessFlow
                        |
          +-------------+-------------+
          |                           |
     Frontend                    Backend
      React + Vite                    |
                              Node.js + Express
                                      |
                 +--------------------+--------------------+
                 |                    |                    |
             Routes              Middleware           Controllers
                 |                    |                    |
          API Endpoints         JWT Authentication    Business Logic
                                Role Authorization          |
                                                            |
                                                        Mongoose
                                                            |
                                                        MongoDB
```

### Backend Modules

| Module | Responsibility |
|---|---|
| Authentication | User registration and login |
| Middleware | JWT authentication and RBAC |
| User Management | Retrieve user information |
| Application Management | Create and list applications |
| Entitlement Management | Manage application permissions |
| Access Requests | Submit and retrieve access requests |

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend API framework |
| MongoDB | NoSQL database |
| Mongoose | Database modeling and interaction |
| JWT | Authentication and token validation |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |
| CORS | Cross-origin request handling |
| Nodemon | Development server monitoring |

## Project Structure

```text
AccessFlow/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── accessRequestController.js
│   │   │   ├── applicationController.js
│   │   │   ├── authController.js
│   │   │   ├── entitlementController.js
│   │   │   └── userController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── roleMiddleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── AccessRequest.js
│   │   │   ├── Application.js
│   │   │   ├── Entitlement.js
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   ├── accessRequestRoutes.js
│   │   │   ├── applicationRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   ├── entitlementRoutes.js
│   │   │   └── userRoutes.js
│   │   │
│   │   └── server.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/       # Planned
├── automation/     # Planned
├── .gitignore
└── README.md
```

## Database Design

AccessFlow currently uses MongoDB with Mongoose schemas.

### 1. User

Stores employee and administrator information.

| Field | Description |
|---|---|
| fullName | User's full name |
| email | Unique email address |
| department | Department name |
| manager | Reference to reporting manager |
| role | Employee / Manager / Admin |
| status | Active / Inactive |
| passwordHash | Hashed password |

### 2. Application

Stores registered enterprise applications.

| Field | Description |
|---|---|
| name | Application name |
| description | Application description |
| category | CRM / ERP / Developer Platform / Infrastructure / Other |
| isActive | Application status |

### 3. Entitlement

Represents a permission or access level within an application.

| Field | Description |
|---|---|
| application | Reference to Application |
| name | Entitlement name |
| description | Permission description |
| riskLevel | Low / Medium / High |
| isActive | Entitlement status |

A compound unique index prevents duplicate entitlement names within the same application.

### 4. AccessRequest

Stores employee access requests and their review information.

| Field | Description |
|---|---|
| requestedBy | Employee submitting the request |
| manager | Assigned manager |
| application | Requested application |
| entitlement | Requested permission |
| requestType | Add / Remove |
| justification | Business justification |
| status | Pending / Approved / Rejected / Cancelled |
| reviewedBy | Manager who reviewed the request |
| reviewedAt | Review timestamp |
| reviewComments | Manager's comments |

## Role-Based Access Control

AccessFlow uses three primary roles.

| Feature | Employee | Manager | Admin |
|---|:---:|:---:|:---:|
| Register / Login | Yes | Yes | Yes |
| View Applications | Yes | Yes | Yes |
| View Entitlements | Yes | Yes | Yes |
| Submit Access Request | Yes | Yes | Yes |
| View Own Requests | Yes | Yes | Yes |
| View All Users | No | No | Yes |
| Create Applications | No | No | Yes |
| Create Entitlements | No | No | Yes |
| Review Assigned Requests | Planned | Planned | No |

Manager review permissions are under development. The intended workflow restricts managers to requests assigned to them.

## API Documentation

Base URL:

```text
http://localhost:5000
```

All protected endpoints require a JWT in the Authorization header:

```text
Authorization: Bearer <JWT_TOKEN>
```

### Authentication APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a user | Public |
| POST | `/api/auth/login` | Authenticate a user | Public |
| GET | `/api/auth/me` | Retrieve logged-in user | Authenticated |

**Example registration request:**

```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "department": "Engineering"
}
```

Public registration creates an employee account by default.

### User Management APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/users` | Retrieve all users | Admin |
| PATCH | `/api/users/:id` | Update role, active status, or employee manager | Admin |

### Application APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/applications` | Retrieve active applications | Authenticated |
| POST | `/api/applications` | Create an application | Admin |
| PATCH | `/api/applications/:id` | Update or activate/deactivate an application | Admin |

**Example application request:**

```json
{
  "name": "Salesforce",
  "description": "Customer Relationship Management platform",
  "category": "CRM"
}
```

### Entitlement APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/entitlements` | Create an entitlement | Admin |
| GET | `/api/entitlements/application/:applicationId` | Retrieve application entitlements | Authenticated |
| PATCH | `/api/entitlements/:id` | Update or activate/deactivate an entitlement | Admin |

**Example entitlement request:**

```json
{
  "applicationId": "APPLICATION_OBJECT_ID",
  "name": "Sales User",
  "description": "Standard Salesforce sales permissions",
  "riskLevel": "Low"
}
```

### Access Request APIs

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/access-requests` | Submit an access request | Authenticated |
| GET | `/api/access-requests/my` | Retrieve own request history | Authenticated |
| GET | `/api/access-requests/manager` | Retrieve requests assigned to the manager | Manager |
| PATCH | `/api/access-requests/:id/review` | Approve or reject an assigned request | Manager |
| GET | `/api/access-requests/admin?status=Approved` | List requests for administration | Admin |

**Example Add request:**

```json
{
  "applicationId": "APPLICATION_OBJECT_ID",
  "entitlementId": "ENTITLEMENT_OBJECT_ID",
  "requestType": "Add",
  "justification": "Access required for project responsibilities."
}
```

**Example Remove request:**

```json
{
  "applicationId": "APPLICATION_OBJECT_ID",
  "entitlementId": "ENTITLEMENT_OBJECT_ID",
  "requestType": "Remove",
  "justification": "I no longer require access to this application."
}
```

New requests are created with `Pending` status.

### Provisioning and dashboards

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/provisioning/my` | Retrieve own access assignments | Authenticated |
| POST | `/api/provisioning/:id/provision` | Simulate provisioning for an approved request | Admin |
| GET | `/api/dashboard/employee` | Employee access and request summary | Authenticated |
| GET | `/api/dashboard/manager` | Manager review summary | Manager |
| GET | `/api/dashboard/admin` | Organization governance summary | Admin |
| GET | `/api/audit-logs` | Paginated audit events | Admin |

Admin user management supports promoting an employee account to `manager`, then assigning that active manager to employees. New public registrations are employees and must be assigned a manager by an admin before their requests can enter a manager review queue.

## Security Implementation

Security is an important part of the AccessFlow architecture.

Current security measures include:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Database-backed user validation.
- Role-based authorization.
- Prevention of public role escalation during registration.
- Validation of application and entitlement references.
- Request ownership restrictions for employee history.
- Active and inactive user checks during authentication.
- Input validation for access request details.

**HTTP authorization responses:**

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid input |
| 401 | Authentication required or invalid |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Duplicate resource |
| 500 | Internal server error |

## Getting Started

Follow these steps to run AccessFlow locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation
- Git
- Postman (for API testing)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/AccessFlow.git
cd AccessFlow
```

### 2. Navigate to the backend

```bash
cd backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never commit your actual `.env` file or credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Expected output:

```text
MongoDB Connected Successfully
Server running on port 5000
```

### 6. Verify the server

Open:

```text
http://localhost:5000/
```

The backend should return its welcome response.

### 7. Start the frontend

Open a second terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend uses `VITE_API_URL` as the API base URL. Set it in `frontend/.env` to `http://localhost:5000/api` when using the local backend. Register an employee account, then sign in as an admin account to create applications, entitlements, managers, and employee reporting assignments.

## Testing

The backend APIs have been manually tested using Postman.

Completed verification checkpoints include:

- MongoDB connection.
- User registration and login.
- Password hashing and authentication.
- JWT-protected routes.
- Employee and admin authorization checks.
- Application creation.
- Entitlement creation.
- Employee read permissions.
- Employee restrictions on administrative operations.
- Add access request submission.
- Remove access request submission.
- Employee request history.
- Manager assignment to access requests.

Automated test coverage is planned.

## Development Roadmap

| Milestone | Feature | Status |
|---|---|---|
| Day 1 | Backend initialization | Completed |
| Day 2 | MongoDB integration | Completed |
| Day 3 | User schema and data modeling | Completed |
| Day 4 | Registration and login APIs | Completed |
| Day 5 | JWT authentication | Completed |
| Day 6 | Role-Based Access Control | Completed |
| Day 7 | Application and entitlement management | Completed |
| Day 8 | Access request management | Completed |
| Day 9 | Manager approval and rejection workflow | In Progress |
| Day 10 | Provisioning and de-provisioning simulation | Planned |
| Day 11 | Audit logging | Planned |
| Day 12 | Frontend dashboard | Planned |
| Day 13 | Integration and testing | Planned |
| Day 14 | Documentation and deployment | Planned |

## Future Enhancements

The long-term vision for AccessFlow includes:

- Centralized IAM dashboard.
- Multi-level approval workflows.
- Automated provisioning and de-provisioning simulation.
- Comprehensive audit trails.
- Risk-based entitlement management.
- Access review and certification workflows.
- Integration-ready architecture for enterprise identity systems.
- Reporting and access governance analytics.

## Learning Objectives

This project is also a practical exploration of enterprise IAM concepts, including:

- Identity lifecycle management.
- User Access Management (UAM).
- Authentication vs. Authorization.
- Role-Based Access Control.
- Application and entitlement governance.
- Access request and approval workflows.
- Joiner, Mover, Leaver (JML) concepts.
- Provisioning and de-provisioning.
- Security controls and auditability.

## Disclaimer

AccessFlow is an independent learning and portfolio project. It uses synthetic users, applications, and access records.

It is not connected to any organization's internal infrastructure, identity systems, or production environment.

## Author

**Aastha Vashishtha**

Computer Science Engineering | Cyber Security

Interested in Identity and Access Management, Cybersecurity, Backend Development, and Process Automation.

---

⭐ If you find this project interesting, consider starring the repository!
