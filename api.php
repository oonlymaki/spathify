<?php
header("Content-Type: application/json; charset=UTF-8");

$conn = new mysqli("localhost", "root", "", "spathify");

if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode(["error" => "DB connection failed"]);
  exit;
}

$conn->set_charset("utf8mb4");

$sql = "SELECT id, title, description, icon, skills, course_tags FROM careers";
$result = $conn->query($sql);

if (!$result) {
  http_response_code(500);
  echo json_encode(["error" => $conn->error]);
  exit;
}

$data = [];

while ($row = $result->fetch_assoc()) {

  $row["skills"] = json_decode($row["skills"], true);
  if (!is_array($row["skills"])) $row["skills"] = [];

  $row["course_tags"] = json_decode($row["course_tags"], true);
  if (!is_array($row["course_tags"])) $row["course_tags"] = [];

  $data[] = $row;
}

echo json_encode($data);