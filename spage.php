<?php
header("Content-Type: application/json; charset=UTF-8");

$conn = new mysqli("localhost", "root", "", "spathify");

if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode(["error" => "DB connection failed"]);
  exit;
}

$conn->set_charset("utf8mb4");

// GET JSON
$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data["user_id"])) {
  http_response_code(400);
  echo json_encode(["error" => "Invalid input"]);
  exit;
}

// SAFE VALUES
$user_id = (int)$data["user_id"];
$top1 = $data["top1"] ?? null;
$top2 = $data["top2"] ?? null;
$top3 = $data["top3"] ?? null;
$scores = json_encode($data["scores"] ?? []);

// PREPARE
$stmt = $conn->prepare("
  INSERT INTO assessment_results (user_id, top1, top2, top3, scores)
  VALUES (?, ?, ?, ?, ?)
");

if (!$stmt) {
  http_response_code(500);
  echo json_encode(["error" => "Prepare failed"]);
  exit;
}

$stmt->bind_param("issss", $user_id, $top1, $top2, $top3, $scores);

if ($stmt->execute()) {
  echo json_encode([
    "success" => true,
    "message" => "Assessment saved"
  ]);
} else {
  http_response_code(500);
  echo json_encode(["error" => $stmt->error]);
}

$stmt->close();
$conn->close();
?>