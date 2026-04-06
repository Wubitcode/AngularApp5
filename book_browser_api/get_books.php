<?php

// 🛡️ CORS Headers - Allows my Angular App (Port 4200) to talk to XAMPP (Port 80)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE, PUT");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Handle "Preflight" requests (Browsers send an OPTIONS request first)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

//  existing database connection code starts here...
$host = "localhost";
// ...
include 'db_connect.php';

// SQL query to get all books
$sql = "SELECT id, title, author, description, image_url as image FROM books";

try {
    $result = $conn->query($sql);
    $books = [];

    while($row = $result->fetch_assoc()) {
        $books[] = $row;
    }

    // Send the data back to Angular as JSON
    echo json_encode($books);

} catch (Exception $e) {
    echo json_encode(["error" => "Could not fetch books"]);
}
?>