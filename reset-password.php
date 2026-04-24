<?php
header("Content-Type: application/json");
include 'config.php';

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

if (!$email || !$password) {
    echo json_encode(["status"=>"error","message"=>"Missing fields"]);
    exit;
}

// hash password
$hashed = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare("UPDATE users SET password=? WHERE email=?");
$stmt->bind_param("ss", $hashed, $email);

if ($stmt->execute()) {
    echo json_encode([
        "status"=>"success",
        "message"=>"Password updated successfully"
    ]);
} else {
    echo json_encode([
        "status"=>"error",
        "message"=>"Update failed"
    ]);
}
?>