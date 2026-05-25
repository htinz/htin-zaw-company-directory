<?php

// Remove error reporting lines in production
ini_set('display_errors', 'On');
error_reporting(E_ALL);

// Include configuration and set header
include "config.php";
header('Content-Type: application/json; charset=UTF-8');

// Start timing
$executionStartTime = microtime(true);

// Establish database connection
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

// Prepare and execute query to retrieve location name and count of associated departments
$query = $conn->prepare('SELECT l.name AS locationName,
                                (SELECT COUNT(id) FROM department WHERE locationID = l.id) AS departmentCount
                        FROM location l
                        WHERE l.id = ?');
$query->bind_param("i", $_GET['id']);
$query->execute();
$result = $query->get_result();
$row = $result->fetch_assoc();

$locationName = $row ? $row['locationName'] : null; // Check if $row is not null
$departmentCount = $row ? (int) $row['departmentCount'] : 0; // Check if $row is not null

if ($departmentCount > 0) {
    // Location is associated with departments, so we can't delete it
    $output['status']['code'] = "400";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "We are unable to delete $locationName location as it is currently associated with $departmentCount department.";
    $output['data'] = [];
    mysqli_close($conn);
    echo json_encode($output);
    exit;
}

// Prepare and execute deletion query
$query = $conn->prepare('DELETE FROM location WHERE id = ?');
$query->bind_param("i", $_GET['id']);
$query->execute();

// Check for query execution errors
if ($query === false) {
    $output['status']['code'] = "400";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "Query failed";
    $output['data'] = [];
    mysqli_close($conn);
    echo json_encode($output);
    exit;
}

// Success response
$output['status']['code'] = "200";
$output['status']['id'] = "ok";
$output['status']['description'] = "Success";
$output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
$output['data']['locationName'] = [$locationName];

// Close database connection and output response
mysqli_close($conn);
echo json_encode($output);
