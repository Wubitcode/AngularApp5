<?php
// ===============================
// Delete Book API (delete_book.php)
// ===============================

// 1️⃣ CORS Headers: Allow cross-origin requests
// This is needed when your Angular frontend is on a different domain/port
header("Access-Control-Allow-Origin: *"); // Allow all origins
header("Access-Control-Allow-Methods: POST, OPTIONS"); // Allowed HTTP methods
header("Access-Control-Allow-Headers: Content-Type, Authorization"); // Allowed headers

// 2️⃣ Handle preflight OPTIONS request (browser sends this before POST)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(); // No further processing for OPTIONS requests
}

// 3️⃣ Include database connection
include 'db_connect.php';

// 4️⃣ Read JSON data sent in POST body
$data = json_decode(file_get_contents("php://input"));

// 5️⃣ Check if 'id' is provided in the request
if (!empty($data->id)) {
    $id = $data->id;

    // 6️⃣ Prepare SQL statement to prevent SQL injection
    $stmt = $conn->prepare("DELETE FROM books WHERE id = ?");
    $stmt->bind_param("i", $id); // 'i' indicates integer type

    // 7️⃣ Execute the query and return JSON response
    if ($stmt->execute()) {
        echo json_encode([
            "success" => true,
            "message" => "Book deleted"
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "Error deleting book"
        ]);
    }
} else {
    // 8️⃣ No ID provided: send error response
    echo json_encode([
        "success" => false,
        "message" => "No ID provided"
    ]);
}
?>