<?php

// Include database configuration
include "config.php";
// Set the response header
header('Content-Type: application/json; charset=UTF-8');
// Start timing execution
$executionStartTime = microtime(true);

// Retrieve data from request parameters
$id = $_POST['editDepartmentId'];
$departmentName = $_POST['editDepartmentName'];
$locationID = $_POST['editDepartmentLocation'];

// Check if all parameters are provided
if (!isset($id, $departmentName)) {
    $output['status']['code'] = "400";
    $output['status']['description'] = "Parameters are missing";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    echo json_encode($output);
    exit;
}
// Establish database connection
$conn = new mysqli($cd_host, $cd_user, $cd_password, $cd_dbname, $cd_port, $cd_socket);
// Check for database connection errors
if ($conn->connect_errno) {
    $output['status']['code'] = "300";
    $output['status']['description'] = "Database connection error";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    echo json_encode($output);
    exit;
}

// Prepare and execute the UPDATE query
$query = $conn->prepare('UPDATE department SET name=?, locationID=? WHERE id=?');
$query->bind_param('sii', $departmentName, $locationID, $id);
$query->execute();

// Check if the query execution was successful
if ($query === false) {
    $output['status']['code'] = "400";
    $output['status']['description'] = "Query execution failed";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    echo json_encode($output);
    exit;
}

// If everything executed successfully, return success response
$output['status']['code'] = "200";
$output['status']['description'] = "Department updated successfully";
$output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
echo json_encode($output);

// Close database connection
$conn->close();
