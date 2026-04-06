<?php
// ===============================
// Update Book API (update_book.php)
// ===============================

// 1️⃣ CORS Headers: Allow requests from any origin and specify allowed methods & headers
header("Access-Control-Allow-Origin: *");                // Accept requests from all origins
header("Access-Control-Allow-Methods: POST, OPTIONS");  // Allow POST and preflight OPTIONS requests
header("Access-Control-Allow-Headers: Content-Type, Authorization"); // Required headers

// 2️⃣ Handle preflight OPTIONS request (no further processing)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') { 
    exit(); 
}

// 3️⃣ Include database connection
include 'db_connect.php';

// 4️⃣ Read JSON data from Angular POST request
$data = json_decode(file_get_contents("php://input"));

// 5️⃣ Validate that required fields exist
if (!empty($data->id) && !empty($data->title)) {

    // 6️⃣ Prepare SQL statement to prevent SQL Injection
    $stmt = $conn->prepare("UPDATE books SET title=?, author=?, description=?, image_url=? WHERE id=?");
    
    // 7️⃣ Bind parameters: "ssssi" = 4 strings + 1 integer (ID)
    $stmt->bind_param(
        "ssssi", 
        $data->title, 
        $data->author, 
        $data->description, 
        $data->image, 
        $data->id
    );

    // 8️⃣ Execute statement and return JSON response
    if ($stmt->execute()) {
        echo json_encode([
            "success" => true, 
            "message" => "Book updated!"
        ]);
    } else {
        echo json_encode([
            "success" => false, 
            "message" => "Update failed"
        ]);
    }
}
?>