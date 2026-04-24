<?php
header("Content-Type: application/json");
include 'config.php';

$sql = "SELECT id, first_name, last_name, email, password FROM users ORDER BY id ASC";
$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {
    $data[] = [
        "id" => (int)$row["id"],
        "first_name" => $row["first_name"],
        "last_name" => $row["last_name"],
        "email" => $row["email"],
        "password" => $row["password"]
    ];
}

echo json_encode($data);
?>