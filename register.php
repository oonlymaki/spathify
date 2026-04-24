<?php
header("Content-Type: application/json");
include 'config.php';

$input = json_decode(file_get_contents("php://input"), true);

$first_name = trim($input['first_name'] ?? '');
$last_name  = trim($input['last_name'] ?? '');
$email      = trim($input['email'] ?? '');
$password   = $input['password'] ?? '';

// ===== VALIDATION =====
if (!$first_name || !$last_name || !$email || !$password) {
    echo json_encode([
        "status" => "error",
        "message" => "Fill all fields"
    ]);
    exit;
}

// ===== CHECK EMAIL EXISTS =====
$stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode([
        "status" => "error",
        "message" => "Email already exists"
    ]);
    exit;
}

// ===== HASH PASSWORD =====
$hashed = password_hash($password, PASSWORD_DEFAULT);

// ===== INSERT USER =====
$stmt = $conn->prepare("
    INSERT INTO users (first_name, last_name, email, password, role)
    VALUES (?, ?, ?, ?, 'user')
");

$stmt->bind_param("ssss", $first_name, $last_name, $email, $hashed);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Account created successfully"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Failed to register"
    ]);
}
?>