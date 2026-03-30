<?php
// db.php
$host = 'localhost';
$baza = 'terminarz';
$uzytkownik = 'root';
$haslo = '';

try {
    $polaczenie = new PDO("mysql:host=$host;dbname=$baza;charset=utf8mb4", $uzytkownik, $haslo);
    $polaczenie->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Nie można połączyć się z bazą.");
}
?>