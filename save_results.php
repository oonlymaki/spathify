<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$top1 = $data["top1"];
$top2 = $data["top2"];
$top3 = $data["top3"];
$scores = json_encode($data["scores"]);

$sql = "INSERT INTO assessment_results (top1, top2, top3, scores)
VALUES (?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssss", $top1, $top2, $top3, $scores);

$stmt->execute();

echo json_encode(["success" => true]);
?>