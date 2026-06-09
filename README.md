# Company Directory

A mobile-first web application for managing company personnel, departments, and locations through a database-driven interface.

## Project Overview

Company Directory is a personnel management application developed as part of a Full-Stack Development Traineeship. The application enables users to manage employee records, departments, and company locations through a responsive and user-friendly interface.

The project demonstrates full CRUD (Create, Read, Update, Delete) functionality, database integration, form validation, and structured software development practices.

## Features

* View employee records
* Add new employees
* Edit employee information
* Delete employee records
* Manage departments
* Manage company locations
* Search and filter personnel data
* Responsive mobile-first design
* Form validation and error handling

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)
* Bootstrap
* AJAX

### Backend

* PHP

### Database

* MySQL

## Key Skills Demonstrated

* CRUD application development
* Database design and management
* SQL queries and data relationships
* PHP server-side scripting
* AJAX and asynchronous requests
* Form validation
* Error handling
* Responsive web design

## Database Structure

The application uses a relational MySQL database with tables such as:

* Personnel
* Departments
* Locations

Relationships between tables are maintained using foreign keys to ensure data integrity.

## Application Workflow

1. Users view personnel records.
2. Users can create, update, or delete records.
3. AJAX requests communicate with PHP server-side scripts.
4. PHP scripts interact with the MySQL database.
5. Updated data is returned and displayed without reloading the page.

## Installation

Clone the repository:

```bash
git clone https://github.com/htinz/htin-zaw-company-directory.git
```

Navigate to the project folder:

```bash
cd htin-zaw-company-directory
```

Import the database into MySQL.

Configure database connection settings.

Run the application using a local web server such as XAMPP, WAMP, or MAMP.

## Project Structure

```text
├── css/
├── js/
├── php/
├── libs/
├── sql/
├── index.html
└── README.md
```

## Challenges and Solutions

### Challenge

Maintaining data consistency between personnel, departments, and locations while supporting full CRUD operations.

### Solution

Implemented relational database design with proper table relationships, validation checks, and structured SQL queries to ensure accurate and reliable data management.

## Future Improvements

* User authentication and role management
* Advanced search and filtering
* Pagination for large datasets
* Audit logs for record changes
* Export data to CSV or Excel

## Learning Outcomes

Through this project, I strengthened my skills in:

* JavaScript
* PHP
* MySQL
* Database design
* CRUD operations
* AJAX integration
* Responsive UI development
* Problem solving and debugging

## Author

Htin Zaw

GitHub: https://github.com/htinz

LinkedIn: https://www.linkedin.com/in/htin-zaw-7a21721a/
