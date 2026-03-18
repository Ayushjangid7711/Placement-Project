# BVICAM Placement Module - Spring Boot Backend

## Tech Stack
- **Java 17** + **Spring Boot 3.2**
- **Spring Security** + **JWT Authentication**
- **Spring Data JPA** + **MySQL (Workbench)**
- **Lombok**

---

## 📁 Project Structure
```
placement-backend/
├── pom.xml
└── src/main/
    ├── java/com/bvicam/placement/
    │   ├── PlacementApplication.java       ← Main entry
    │   ├── config/
    │   │   └── SecurityConfig.java         ← CORS + JWT Security
    │   ├── controller/
    │   │   ├── AuthController.java         ← Login endpoints
    │   │   ├── CompanyController.java      ← Company CRUD
    │   │   ├── StudentController.java      ← Student data + resume
    │   │   ├── PlacementDriveController.java ← Drives + Applications
    │   │   ├── AnalyticsController.java    ← Placement stats
    │   │   └── ContactController.java      ← Contact form + Inquiries
    │   ├── dto/                            ← Request/Response objects
    │   ├── entity/                         ← JPA Database models
    │   ├── repository/                     ← Spring Data queries
    │   ├── security/
    │   │   ├── JwtUtil.java
    │   │   └── JwtAuthFilter.java
    │   ├── service/                        ← Business logic
    │   └── exception/
    │       └── GlobalExceptionHandler.java
    └── resources/
        ├── application.properties          ← DB config
        └── init.sql                        ← MySQL seed data
```

---

## ⚙️ Setup Steps

### 1. MySQL Workbench Setup
```sql
CREATE DATABASE bvicam_placement;
```
Then open `src/main/resources/init.sql` and run it in MySQL Workbench to seed admin user.

### 2. Update application.properties
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bvicam_placement?...
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```

### 3. Build & Run
```bash
mvn clean install
mvn spring-boot:run
```
Server starts at: `http://localhost:8080`

---

## 🔗 API Endpoints

### AUTH
| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| POST | `/api/auth/admin/login` | Public | Admin login |
| POST | `/api/auth/student/login` | Public | Student login (email+password) |
| POST | `/api/auth/company/login` | Public | Company login |

### COMPANY REGISTRATION
| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| POST | `/api/companies/register` | Public | Register new company |
| GET | `/api/companies` | ADMIN | List all companies |
| GET | `/api/companies/pending` | ADMIN | Pending approvals |
| PUT | `/api/companies/{id}/approve` | ADMIN | Approve company |
| PUT | `/api/companies/{id}/reject` | ADMIN | Reject company |

### STUDENTS
| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| GET | `/api/students/data` | ADMIN, COMPANY | Get students (with filters) |
| GET | `/api/students/profile/{userId}` | ADMIN, STUDENT | Get student profile |
| GET | `/api/students/dashboard/{userId}` | ADMIN, STUDENT | Student dashboard stats |
| POST | `/api/students/resume/{userId}` | STUDENT | Upload resume (multipart) |

**Student Data Filters** (query params):
- `branch=MCA`
- `academicYear=2024-2026`
- `department=CS`
- `minCgpa=7.0`
- `placementStatus=PLACED|UNPLACED`

### PLACEMENT DRIVES
| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| GET | `/api/drives/upcoming` | Public | Upcoming drives |
| GET | `/api/drives` | ADMIN | All drives |
| POST | `/api/drives` | ADMIN, COMPANY | Create drive |
| POST | `/api/drives/{driveId}/apply/{userId}` | STUDENT | Apply to drive |
| GET | `/api/drives/applications/{userId}` | STUDENT | My applications |
| PUT | `/api/drives/applications/{id}/status` | ADMIN | Update app status |

### ANALYTICS
| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| GET | `/api/analytics/public` | Public | Placement stats (filterable) |

### CONTACT / INQUIRIES
| Method | URL | Access | Description |
|--------|-----|--------|-------------|
| POST | `/api/contact` | Public | Submit contact form |
| GET | `/api/contact/inquiries` | ADMIN | View all inquiries |
| PUT | `/api/contact/inquiries/{id}/status` | ADMIN | Mark READ/REPLIED |
| PUT | `/api/contact/inquiries/{id}/priority` | ADMIN | Set URGENT/NORMAL |

---

## 🔐 Authentication

All protected endpoints require:
```
Authorization: Bearer <JWT_TOKEN>
```

Default admin credentials:
- Username: `admin`
- Password: `admin@123`

---

## ⚛️ React Integration

### Install Axios in React:
```bash
npm install axios
```

### Create api.js helper:
```javascript
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8080/api' });

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
```

### Example: Admin Login
```javascript
const res = await API.post('/auth/admin/login', { username, password });
localStorage.setItem('token', res.data.token);
localStorage.setItem('role', res.data.role);
```

### Example: Get Students with Filters
```javascript
const res = await API.get('/students/data', {
  params: { branch: 'MCA', minCgpa: 7.0 }
});
```

### Example: Company Registration
```javascript
await API.post('/companies/register', {
  companyName, industry, website,
  hrName, hrEmail, hrPhone, password
});
```
