<?php

// Remove error reporting lines in production
ini_set('display_errors', 'On');
error_reporting(E_ALL);

// Include configuration and set header
include "config.php";
header('Content-Type: application/json; charset=UTF-8');
// header('Content-Type: text/html; charset=UTF-8');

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

// Prepare and execute query to retrieve department name and check for dependencies
$query = $conn->prepare('SELECT d.name AS departmentName, COUNT(p.id) AS num_dependencies
                        FROM department d
                        LEFT JOIN personnel p ON d.id = p.departmentID
                        WHERE d.id = ?
                        GROUP BY d.id');
$query->bind_param("i", $_GET['id']);
$query->execute();
$result = $query->get_result();
$row = $result->fetch_assoc();

$departmentName = $row ? $row['departmentName'] : null; // Check if $row is not null
$num_dependencies_personnel = $row ? (int) $row['num_dependencies'] : 0; // Check if $row is not null

if ($num_dependencies_personnel > 0) {
    // Dependencies exist, return error response
    $output['status']['code'] = "400";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "We are unable to delete $departmentName department because it is currently associated with $num_dependencies_personnel personnel.";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
    $output['data'] = [];
    mysqli_close($conn);
    echo json_encode($output);
    exit;
}


$mail->Body = "<h2>Message from Contact Form</h2>" .
"<p><strong>Sender's Email:</strong> " . $_POST['email'] . "</p>" .
"<p><strong>Message:</strong></p>" .
"<p>" . nl2br($_POST['message']) . "</p>";


// Prepare and execute deletion query
$query = $conn->prepare('DELETE FROM department WHERE id = ?');
$query->bind_param("i", $_GET['id']);
$query->execute();

// Check for query execution errors
if ($query === false) {
    // Error occurred during deletion
    $output['status']['code'] = "400";
    $output['status']['id'] = "failure";
    $output['status']['description'] = "Query failed";
    $output['status']['returnedIn'] = (microtime(true) - $executionStartTime) / 1000 . " ms";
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
// $output['data'] = [];
$output['data']['departmentName'] = [$departmentName];

// Close database connection and output response
mysqli_close($conn);
echo json_encode($output);

