<?php
header("Content-Type: application/json");
include "db.php";

$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if (!$id) {
  echo json_encode(null);
  exit;
}

$stmt = $conn->prepare("
  SELECT id, user_id, top1, top2, top3, scores, created_at
  FROM assessment_results
  WHERE id = ?
  LIMIT 1
");

$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();
$row = $result->fetch_assoc();

if ($row) {
  $row["scores"] = json_decode($row["scores"], true) ?? [];
}

echo json_encode($row);
?>