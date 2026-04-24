<?php
header("Content-Type: application/json");
include "db.php";

$user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 0;

if (!$user_id) {
  echo json_encode([]);
  exit;
}

$stmt = $conn->prepare("
  SELECT id, user_id, top1, top2, top3, scores, created_at
  FROM assessment_results
  WHERE user_id = ?
  ORDER BY created_at ASC
");

$stmt->bind_param("i", $user_id);
$stmt->execute();

$result = $stmt->get_result();

$data = [];

while ($row = $result->fetch_assoc()) {
  $row["scores"] = json_decode($row["scores"], true) ?? [];
  $data[] = $row;
}

echo json_encode($data);
?>