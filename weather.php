<?php

$city = $_GET['city'];

$apiKey = "a3ca2c6d45f4489c99b93417262903";

$url = "http://api.weatherapi.com/v1/current.json?key=".$apiKey."&q=".$city;

$ch = curl_init();

curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);

echo $response;

curl_close($ch);

?>