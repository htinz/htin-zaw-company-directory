<?php

ini_set('display_errors', 'On');
error_reporting(E_ALL);

// Start timing execution
$executionStartTime = microtime(true);

// Include database configuration
include "config.php";
// Set the response header
header('Content-Type: application/json; charset=UTF-8');

// Check if location name is provided in the URL
if (!isset($_GET['name'])) {
    $output['status']['code'] = "400";
    $output['status']['name'] = "failure";
    $output['status']['description'] = "Location name not provided";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    echo json_encode($output);
    exit;
}

// Establish database connection
$conn = new mysqli($cd_host, $cd_user, $cd_password, $cd_dbname, $cd_port, $cd_socket);

// Check for database connection errors
if ($conn->connect_errno) {
    $output['status']['code'] = "300";
    $output['status']['name'] = "failure";
    $output['status']['description'] = "Database connection error";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    echo json_encode($output);
    exit;
}

// Prepare and execute the INSERT query
$query = $conn->prepare('INSERT INTO location (name) VALUES(?)');
$locationName = $_GET['name'];
$query->bind_param('s', $locationName);
$query->execute();

// Check if the query execution was successful
if ($query === false) {
    $output['status']['code'] = "400";
    $output['status']['name'] = "executed";
    $output['status']['description'] = "Query execution failed";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    echo json_encode($output);
    exit;
}

// If everything executed successfully, return success response
$output['status']['code'] = "200";
$output['status']['name'] = "ok";
$output['status']['description'] = "Location inserted successfully";
$output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";

echo json_encode($output);

// Close database connection
$conn->close();
