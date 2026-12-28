# Employee Task Tracker (Full-Stack .NET 9 + React + Azure)

A full-stack task management web application built with **ASP.NET Core 9 Web API**, **Entity Framework Core**, **MS SQL Server**, and **ReactJS**, deployed on **Microsoft Azure**.

## Live Cloud Demo
- **Live React App:** [https://azurestaticapps.net](https://icy-pond-03cff5c00.4.azurestaticapps.net/)
- **Live Azure Swagger API:**[ https://azurewebsites.net](https://tasktracker-api-chandni-axb6axdmfkh3enbg.centralindia-01.azurewebsites.net/swagger/index.html)
- **Cloud Infrastructure:** Hosted on Microsoft Azure Static Web Apps, Azure App Service, and Azure SQL Database *(Note: Built on Azure Free Tier—initial load may take ~15–20 seconds while Azure SQL Serverless wakes up from auto-pause).*

## Tech Stack
- **Backend:** C#, ASP.NET Core 9 Web API, Entity Framework Core (Code-First Migrations)
- **Database:** MS SQL Server / Azure SQL Database
- **Frontend:** ReactJS (Vite), JavaScript (ES6+), REST API Integration (`fetch`)
- **Cloud & Tools:** Microsoft Azure (Static Web Apps, App Service, Azure SQL), GitHub Actions CI/CD, Swagger/OpenAPI, Git

## Key Features
- Full CRUD operations (`GET`, `POST`, `PUT`, `DELETE`) via RESTful API endpoints
- Dynamic task filtering by status (`Pending`, `InProgress`, `Completed`) using query parameters
- Real-time UI state updates with React hooks (`useState`, `useEffect`)
- Automated CI/CD frontend deployment via GitHub Actions to Azure Static Web Apps
- Cross-Origin Resource Sharing (CORS) configured for decoupled frontend-backend communication
