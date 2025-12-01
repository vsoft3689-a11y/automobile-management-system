# Automobile System

A full-stack web application for managing vehicles and test drive bookings, built with React (frontend) and Spring Boot (backend).

## Features

### Admin Features
- **Login**: Admin login with unique email and password
- **Vehicle Management**:
  - Add new vehicles (name, model, brand, manufacturing year, price, image - JPG format)
  - Edit vehicle details
  - Delete vehicles
  - View vehicle details
- **Test Drive Management**:
  - View all test drive requests
  - Approve requests with date, time, and day
  - Accept test drives after payment completion
  - Email notifications to users

### User Features
- **Registration & Login**: Multiple user registrations and logins
- **Vehicle Viewing**:
  - View all vehicles with details (name, model, brand, manufacturing year, price, image)
  - Search vehicles by name, model, or brand
- **Test Drive Booking**:
  - Submit test drive requests (name, email, date selection)
  - Track booking status (Pending/Approved)
  - Complete payment through dummy gateway
  - Receive email notifications

## Technology Stack

### Backend
- **Framework**: Spring Boot 4.0.0
- **Database**: MySQL 8
- **Security**: Spring Security with JWT
- **Email**: Spring Mail
- **Java Version**: 17

### Frontend
- **Framework**: React 18.2.0
- **Routing**: React Router DOM 6.20.0
- **HTTP Client**: Axios 1.6.2

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- Node.js 14+ and npm
- Email account for sending notifications (Gmail recommended)

## Installation & Setup

### Backend Setup

1. **Database Configuration**
   - Create a MySQL database named `automobile_db`
   - Update `src/main/resources/application.properties` with your database credentials:
     ```properties
     spring.datasource.username=your_username
     spring.datasource.password=your_password
     ```

2. **Email Configuration**
   - Update email settings in `application.properties`:
     ```properties
     spring.mail.username=your-email@gmail.com
     spring.mail.password=your-app-password
     ```
   - For Gmail, use an App Password (not your regular password)

3. **Build and Run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   The backend will run on `http://localhost:8080`

4. **Default Admin Credentials**
   - Email: `admin@automobile.com`
   - Password: `admin123`
   - (Created automatically on first run)

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## Project Structure

```
automobile-system/
├── src/
│   └── main/
│       ├── java/com/automobile/automobile_system/
│       │   ├── config/          # Configuration classes
│       │   ├── controller/      # REST controllers
│       │   ├── dto/             # Data Transfer Objects
│       │   ├── entity/          # JPA entities
│       │   ├── exception/       # Exception handlers
│       │   ├── repository/      # JPA repositories
│       │   ├── security/        # Security configuration
│       │   └── service/         # Business logic
│       └── resources/
│           └── application.properties
└── frontend/
    └── src/
        ├── components/          # Reusable components
        ├── context/             # React context
        ├── pages/               # Page components
        └── services/            # API services
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User/Admin login

### Vehicles (Public)
- `GET /api/vehicles/public/all` - Get all vehicles
- `GET /api/vehicles/public/search?keyword=...` - Search vehicles
- `GET /api/vehicles/public/images/{filename}` - Get vehicle image

### Vehicles (Admin)
- `POST /api/admin/vehicles` - Add vehicle
- `PUT /api/admin/vehicles/{id}` - Update vehicle
- `DELETE /api/admin/vehicles/{id}` - Delete vehicle
- `GET /api/admin/vehicles/{id}` - Get vehicle by ID

### Test Drive (Public)
- `POST /api/test-drive/public/request` - Create test drive request
- `GET /api/test-drive/public/{requestId}` - Get request by ID

### Test Drive (User)
- `GET /api/user/test-drive/my-requests?userId={id}` - Get user's requests
- `POST /api/user/test-drive/{requestId}/payment` - Complete payment

### Test Drive (Admin)
- `GET /api/admin/test-drive/all` - Get all requests
- `POST /api/admin/test-drive/{requestId}/approve` - Approve request
- `POST /api/admin/test-drive/{requestId}/accept` - Accept test drive

## Features Implementation

### Security
- JWT-based authentication
- Role-based access control (ADMIN/USER)
- Password encryption using BCrypt
- CORS configuration for frontend

### Error Handling
- Global exception handler
- Validation error messages
- User-friendly error responses

### Email Notifications
- Test drive request notifications to admin
- Approval emails to users
- Payment confirmation emails
- Test drive acceptance emails

### File Upload
- Vehicle image upload (JPG only)
- Image storage in `uploads/vehicles/` directory
- Image serving endpoint

## Coding Standards

- **Naming Conventions**: 
  - Classes: PascalCase
  - Methods/Variables: camelCase
  - Constants: UPPER_SNAKE_CASE
- **Architecture**: Layered architecture (Controller → Service → Repository)
- **Exception Handling**: Centralized exception handling with proper HTTP status codes
- **Validation**: Bean validation annotations
- **Documentation**: Inline comments for complex logic

## Testing

### Backend
```bash
mvn test
```

### Frontend
```bash
cd frontend
npm test
```

## Production Deployment

1. **Backend**: Build JAR file and deploy
   ```bash
   mvn clean package
   java -jar target/automobile-system-0.0.1-SNAPSHOT.jar
   ```

2. **Frontend**: Build production bundle
   ```bash
   cd frontend
   npm run build
   ```
   Deploy the `build` folder to a web server

## Notes

- The payment gateway is a dummy implementation for demonstration purposes
- Email functionality requires proper SMTP configuration
- Image uploads are stored locally; consider cloud storage for production
- Admin user is created automatically on first application startup

## License

This project is for educational/demonstration purposes.

