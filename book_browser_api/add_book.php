<?php
// 1. Allow your Angular app to access this script
header("Access-Control-Allow-Origin: http://localhost:4200");

// 2. Allow specific methods
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

// 3. Allow the browser to send Content-Type headers
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// 4. Handle the "Pre-flight" request (The browser sends this first to check permissions)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include 'db_connect.php';

// Get the JSON data from Angular
$data = json_decode(file_get_contents("php://input"));

if (!empty($data->title) && !empty($data->author)) {
    
    // 🛡️ Safety Check: If description or image is missing, use a default string
    $title = $data->title;
    $author = $data->author;
    $description = $data->description ?? 'No description provided.';
    $image = $data->image ?? 'bookbrowselogo.png'; // Using your new logo as default!

    $stmt = $conn->prepare("INSERT INTO books (title, author, description, image_url) VALUES (?, ?, ?, ?)");
    
    // Bind the clean variables
    $stmt->bind_param("ssss", $title, $author, $description, $image);

    if ($stmt->execute()) {
        // Return the new ID so Angular can update the list
        echo json_encode(["success" => true, "id" => $stmt->insert_id]);
    } else {
        // 🕵️ Debug: If it fails, PHP will tell you exactly why (e.g., Table doesn't exist)
        echo json_encode(["success" => false, "message" => $stmt->error]);
    }
    
    $stmt->close();
} else {
    echo json_encode(["success" => false, "message" => "Required fields (Title/Author) missing"]);
}

$conn->close();
?>