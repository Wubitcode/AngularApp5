<?php
// 1. Security Headers (CORS)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit;
}

include 'db_connect.php';

// 2. Get the ID from the URL (e.g., get_book_details.php?id=3)
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($id > 0) {
    // 🛡️ Security-First: Use Prepared Statements to prevent SQL Injection
    // 💡 Alias: 'image_url AS image' to match my Angular Model
    $stmt = $conn->prepare("SELECT id, title, author, description, image_url AS image FROM books WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    $book = $result->fetch_assoc();

    if ($book) {
        // Success: Send the single book object
        echo json_encode($book);
    } else {
        // Error: Book ID doesn't exist in MariaDB
        http_response_code(404);
        echo json_encode(["error" => "Book not found in database"]);
    }
    $stmt->close();
} else {
    // Error: No ID provided
    http_response_code(400);
    echo json_encode(["error" => "Invalid or missing ID"]);
}

$conn->close();
?>