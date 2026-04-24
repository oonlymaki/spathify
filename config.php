<?php
$conn = new mysqli("localhost", "root", "", "spathify");

if ($conn->connect_error) {
    die(json_encode([
        "status" => "error",
        "message" => "Database connection failed"
    ]));
}

$conn->set_charset("utf8mb4");
?>