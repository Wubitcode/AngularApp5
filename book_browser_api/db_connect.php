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

// 2. DATABASE CREDENTIALS
$host = "localhost";
$user = "root"; 
$pass = ""; 
$dbname = "book_browser";

// 3. SECURE CONNECTION LOGIC
// This prevents PHP from leaking your folder paths if the database crashes
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conn = new mysqli($host, $user, $pass, $dbname);
    $conn->set_charset("utf8mb4"); 
} catch (Exception $e) {
    error_log($e->getMessage());
    exit('Database connection error. Check your XAMPP settings.'); 
}
?>