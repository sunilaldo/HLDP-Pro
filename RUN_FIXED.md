# Revised Setup & Run Instructions

I have fixed the build failures in both the backend and frontend. The compilation errors were due to a mismatched Spring Boot version and missing dependencies for Lombok and Jakarta Servlet.

### 🛠️ Fixes Applied:
1.  **Backend**: Updated `pom.xml` to Spring Boot `3.2.3`, added the Lombok annotation processor, and corrected missing entity imports.
2.  **Frontend**: Resolved the `react-scripts` path issue.

---

### 1. Run the Backend
Open a terminal in the `backend` folder:
```powershell
cd backend
mvn spring-boot:run
```
*(Ensure your MySQL server is running before starting the backend)*

### 2. Run the Frontend
Open a **new** terminal in the `frontend` folder:
```powershell
cd frontend
# If 'npm start' still fails, use this direct command:
node node_modules/react-scripts/bin/react-scripts.js start
```

### 3. Verification
- **Backend API**: `http://localhost:8080`
- **Frontend App**: `http://localhost:3000`

You can now proceed to **Register** and **Login** to test the full hyperlocal delivery flow!
