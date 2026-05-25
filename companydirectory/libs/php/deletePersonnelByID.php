<?php

// Remove error reporting lines in production
ini_set('display_errors', 'On');
error_reporting(E_ALL);

include "config.php";
header('Content-Type: application/json; charset=UTF-8');

$executionStartTime = microtime(true);

$conn = new mysqli($cd_host, $cd_user, $cd_password, $cd_dbname, $cd_port, $cd_socket);

// Check for database connection errors
if (mysqli_connect_errno()) {
    $output['status']['code'] = "300";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "Database unavailable";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    $output['data'] = [];
    mysqli_close($conn);
    echo json_encode($output);
    exit;
}

// Check if the id parameter is set and numeric
if (!isset($_GET['id']) || !is_numeric($_GET['id'])) {
    $output['status']['code'] = "400";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "Invalid or missing personnel ID";
    $output['data'] = [];
    mysqli_close($conn);
    echo json_encode($output);
    exit;
}

// Prepare and execute query to get personnel name
$query = $conn->prepare('SELECT CONCAT(firstName, " ", lastName) AS fullName FROM personnel WHERE id = ?');
$query->bind_param("i", $_GET['id']);
$query->execute();
$query->store_result();
$query->bind_result($fullName);
$query->fetch();

// Prepare and execute deletion query
$query = $conn->prepare('DELETE FROM personnel WHERE id = ?');
$query->bind_param("i", $_GET['id']);
$query->execute();

// Check for query execution errors
if ($query === false) {
    // Error occurred during deletion
    $output['status']['code'] = "400";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "Failed to delete personnel.";
    $output['data'] = [];
    mysqli_close($conn);
    echo json_encode($output);
    exit;
}

// Success response
$output['status']['code'] = "200";
$output['status']['id'] = "ok";
$output['status']['description'] = "Personnel deleted successfully.";
$output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
// $output['data'] = [];
$output['data']['fullName'] = $fullName;

// Close database connection and output response
mysqli_close($conn);
echo json_encode($output);
