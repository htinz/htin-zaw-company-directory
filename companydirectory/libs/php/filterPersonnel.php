<?php

// remove next two lines for production
ini_set('display_errors', 'On');
error_reporting(E_ALL);
$executionStartTime = microtime(true);

include "config.php";
header('Content-Type: application/json; charset=UTF-8');

// Check if the request method is POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Receive department and location values from AJAX request
    $selectedDepartment = $_POST['department'] ?? '';
    $selectedLocation = $_POST['location'] ?? '';

    $conn = new mysqli($cd_host, $cd_user, $cd_password, $cd_dbname, $cd_port, $cd_socket);
    // Check for connection errors
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    // Construct SQL query based on selected filters
    $sql = 'SELECT p.lastName, p.firstName, p.jobTitle, p.email, d.name as department, l.name as location FROM personnel p LEFT JOIN department d ON (d.id = p.departmentID) LEFT JOIN location l ON (l.id = d.locationID)';

    $params = [];
    $whereConditions = []; // Array to hold WHERE conditions
// Add filters if selected
    if (!empty($selectedDepartment)) {
        $whereConditions[] = "d.id = ?";
        $params[] = $selectedDepartment; // Add department ID to the parameters array
    }
    if (!empty($selectedLocation)) {
        $whereConditions[] = "l.id = ?";
        $params[] = $selectedLocation; // Add location ID to the parameters array
    }
// Check if any WHERE conditions exist
    if (!empty($whereConditions)) {
        $sql .= " WHERE " . implode(" AND ", $whereConditions);
    }

    // Order by personnel name alphabetically
    $sql .= " ORDER BY p.firstName, p.lastName";

    // Prepare the statement
    $stmt = $conn->prepare($sql);
    // Bind parameters
    if (!empty($params)) {
        // Dynamically bind parameters based on the number of filters applied
        $types = str_repeat("i", count($params)); // Generate a string of "i"s based on the number of parameters
        $stmt->bind_param($types, ...$params); // Use splat operator to unpack the parameters array
    }

    $stmt->execute();
    // Get the result set
    $result = $stmt->get_result();
    $data = [];
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
    $stmt->close();
    $conn->close();
    // Return the filtered results as JSON
    echo json_encode($data);
} else {
    // If the request method is not POST, return an error
    echo json_encode(array("error" => "Invalid request method"));
}
