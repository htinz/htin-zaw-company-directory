<?php
// Include database configuration
include "config.php";
// Set the response header
header('Content-Type: application/json; charset=UTF-8');
// Start timing execution
$executionStartTime = microtime(true);

// Retrieve data from request parameters
$id = $_POST['editPersonnelEmployeeID']; // Assuming 'id' is passed from the form
$firstName = $_POST['editPersonnelFirstName'];
$lastName = $_POST['editPersonnelLastName'];
$jobTitle = $_POST['editPersonnelJobTitle'];
$email = $_POST['editPersonnelEmailAddress'];
$departmentId = $_POST['editPersonnelDepartment'];

// Check if all parameters are provided
if (!isset($id, $firstName, $lastName, $jobTitle, $email, $departmentId)) {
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
$query = $conn->prepare('UPDATE personnel SET firstName=?, lastName=?, jobTitle=?, email=?, departmentID=? WHERE id=?');
$query->bind_param('ssssii', $firstName, $lastName, $jobTitle, $email, $departmentId, $id);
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
$output['status']['description'] = "Personnel updated successfully";
$output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
echo json_encode($output);

// Close database connection
$conn->close();
