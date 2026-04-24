<?php
header("Content-Type: application/json; charset=utf-8");

$conn = new mysqli("localhost", "root", "", "spathify");

if ($conn->connect_error) {
  echo json_encode([
    "error" => "DB connection failed",
    "msg" => $conn->connect_error
  ]);
  exit;
}

$result = $conn->query("SELECT id, title, icon, skills FROM careers");

if (!$result) {
  echo json_encode([
    "error" => "Query failed",
    "msg" => $conn->error
  ]);
  exit;
}

$data = [];

while ($row = $result->fetch_assoc()) {

  $row["skills"] = json_decode($row["skills"], true);

  if (!is_array($row["skills"])) {
    $row["skills"] = [];
  }

  $row["icon"] = (!empty($row["icon"])) ? $row["icon"] : "💼";

  $data[] = $row;
}

echo json_encode($data, JSON_UNESCAPED_UNICODE);
?>