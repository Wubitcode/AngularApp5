<?php
include 'db_connect.php';

$new_password = "password123";
$new_hash = password_hash($new_password, PASSWORD_BCRYPT);

$sql = "UPDATE users SET password_hash = ? WHERE username = 'admin'";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $new_hash);

if ($stmt->execute()) {
    echo "Success! New hash created: " . $new_hash;
} else {
    echo "Error updating: " . $conn->error;
}
?>