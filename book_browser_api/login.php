<?php

// 🛡️ CORS Headers - Allows your Angular App (Port 4200) to talk to XAMPP (Port 80)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, DELETE, PUT");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

// Handle "Preflight" requests (Browsers send an OPTIONS request first)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// existing database connection code starts here...
$host = "localhost";
// ...
include 'db_connect.php';

$data = json_decode(file_get_contents("php://input"));

if ($data && !empty($data->username) && !empty($data->password)) {
    $username = $data->username;
    $password = $data->password;

    $stmt = $conn->prepare("SELECT password_hash, role FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($user = $result->fetch_assoc()) {
        
        // This is the part I asked about:
        if (password_verify($password, $user['password_hash'])) {
            echo json_encode(["success" => true, "role" => $user['role']]);
        } else {
    // SECURITY DEBUG: Let me see if there are hidden characters
    $received_password = $password;
    echo json_encode([
        "success" => false, 
        "message" => "Invalid password",
        "debug_received" => "|" . $received_password . "|", // The pipes show hidden spaces
        "debug_is_bcrypt" => (strpos($user['password_hash'], '$2y$') === 0),
        "hash_length" => strlen($user['password_hash'])
    ]);
}
    } else {
        echo json_encode(["success" => false, "message" => "User not found"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Empty data received"]);
}
?>