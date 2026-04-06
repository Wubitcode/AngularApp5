<?php
// ===============================
// User Registration API (register.php)
// ===============================

// 1️⃣ CORS Headers: Allow requests from Angular frontend
header("Access-Control-Allow-Origin: http://localhost:4200"); // Only allow local dev
header("Access-Control-Allow-Methods: POST, OPTIONS");        // Allowed HTTP methods
header("Access-Control-Allow-Headers: Content-Type");         // Allow JSON requests

// 2️⃣ Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit; // No further processing for OPTIONS requests
}

// 3️⃣ Include database connection
include 'db_connect.php';

// 4️⃣ Read JSON data from POST body
$data = json_decode(file_get_contents("php://input"));

// 5️⃣ Validate required fields
if (!empty($data->username) && !empty($data->email) && !empty($data->password)) {

    // 6️⃣ SECURITY: Hash the password using BCRYPT
    $hashed_password = password_hash($data->password, PASSWORD_BCRYPT);

    // 7️⃣ Set default role for new user
    $role = 'user';

    // 8️⃣ Prepare SQL statement to prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $data->username, $data->email, $hashed_password, $role);

    // 9️⃣ Execute query and return JSON response
    if ($stmt->execute()) {
        echo json_encode([
            "status" => "success",
            "message" => "Account created!"
        ]);
    } else {
        echo json_encode([
            "status" => "error",
            "message" => "User or Email already exists."
        ]);
    }

    // 10️⃣ Close statement
    $stmt->close();

} else {
    // 11️⃣ Return error if required data is missing
    echo json_encode([
        "status" => "error",
        "message" => "Incomplete data."
    ]);
}

// 12️⃣ Close database connection
$conn->close();
?>