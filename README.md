# Tasky Backend - Spring Security Learning Project

This is the backend service for the Tasky Todo application, built with **Spring Boot** and **Spring Security**.

## 🎯 Learning Objectives
This backend was specifically designed to implement and master:
- **Spring Security Configuration**: Customizing the filter chain and security rules.
- **JWT Authentication**: Implementing stateless session management with JSON Web Tokens.
- **RESTful API Design**: Building secure endpoints for user management and task operations.
- **Database Integration**: Using Spring Data JPA with MySQL for persistent storage.

## 🏗️ Status
- **Development Phase**: Still in active development.
- **Security Audit**: Recently audited for hardcoded secrets and updated to use environment variables for better security hygiene.

## 🚀 Getting Started
1. **Clone the repo**.
2. **Configure Environment**: Copy `.env.example` to `.env` (or set environment variables) with your database credentials and a secure `JWT_SECRET`.
3. **Run**: Use `./mvnw spring-boot:run` to start the server on `http://localhost:8080`.

## 🛠️ Tech Stack
- Java 21
- Spring Boot 4.0.0 (Pre-release/Snapshot)
- Spring Security
- Spring Data JPA
- MySQL Connector
- JJWT (Java JWT)
thank you
