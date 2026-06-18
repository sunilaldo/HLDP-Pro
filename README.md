# HLDP - Hyperlocal Delivery Platform (Swiggy Clone)

A full-featured food and grocery delivery platform with Spring Boot, React, and MySQL.

## Prerequisites
- **Java 17+**
- **Node.js 12+**
- **MySQL 8.0+**
- **Maven 3.6+**

## Project Structure
- `/backend`: Spring Boot REST API
- `/frontend`: React + TailwindCSS SPA
- `/database`: MySQL Schema SQL

---

## 1. Database Setup
1. Open your MySQL client (Workbench, Terminal, etc.).
2. Execute the script in `database/schema.sql`.
3. Ensure you have a database named `hldp`.
4. Update `backend/src/main/resources/application.properties` with your MySQL `username` and `password`.

---

## 2. Backend Setup
1. Navigate to the `backend` folder.
2. Build the project:
   ```bash
   mvn clean install
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The API will be available at `http://localhost:8080`.

---

## 3. Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:3000`.

---

## 4. Testing the Application
1. **Signup**: Go to `/register` and create a new account.
2. **Login**: Use your credentials at `/login`.
3. **Browse**: Switch between "Food" and "Grocery" tabs on the home page.
4. **Order**: 
   - Visit a Restaurant or Grocery Store.
   - Click "ADD" or "+" on items.
   - Go to your Cart.
   - Click "Pay" to complete the mock payment.
5. **Track**: View your order history in the "Orders" page.

---

## Features
- ✅ **Full-stack JWT Auth**: Secure login/signup.
- ✅ **Mixed Cart**: Buy food and groceries in one session.
- ✅ **Responsive UI**: Premium Tailwind design.
- ✅ **Mock Payments**: Instant order completion for testing.
- ✅ **Real-time Tracking**: Order status and history views.
