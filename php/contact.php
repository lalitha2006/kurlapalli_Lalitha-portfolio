<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/../vendor/autoload.php';

header('Content-Type: application/json');

// ================= DATABASE =================
$host = "localhost";
$db   = "portfolio_db";
$user = "root";
$pass = "";

// ================= GMAIL =================
$senderEmail = "kurlapallilalitha62@gmail.com";
$receiverEmail = "kurlapallilalitha2006@gmail.com";

// IMPORTANT:
// Paste your Google App Password below.
// Remove spaces if Google displayed it with spaces.
$appPassword = getenv('PORTFOLIO_GMAIL_APP_PASSWORD');

// ================= FORM DATA =================
$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

if (!$name || !$email || !$message) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "error" => "All fields are required."
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "error" => "Invalid email address."
    ]);
    exit;
}

try {

    // ================= DATABASE CONNECTION =================
    $conn = new mysqli($host, $user, $pass, $db);

    if ($conn->connect_error) {
        throw new Exception("Database connection failed.");
    }

    // Create messages table if it doesn't exist
    $stmt = $conn->prepare(
        "CREATE TABLE IF NOT EXISTS messages (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )"
    );

    $stmt->execute();
    $stmt->close();

    // Save message to database
    $insert = $conn->prepare(
        "INSERT INTO messages (name, email, message)
         VALUES (?, ?, ?)"
    );

    $insert->bind_param("sss", $name, $email, $message);
    $insert->execute();
    $insert->close();

    // ================= SEND EMAIL =================
    $mail = new PHPMailer(true);

    // SMTP configuration
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = $senderEmail;
    $mail->Password   = $appPassword;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // Email sender
    $mail->setFrom($senderEmail, 'Lalitha Portfolio');

    // Send to your personal email
    $mail->addAddress($receiverEmail);

    // When you click Reply, reply directly to the visitor
    $mail->addReplyTo($email, $name);

    // Email content
    $mail->isHTML(true);
    $mail->Subject = "New Portfolio Contact Message";

    $mail->Body = "
        <h2>New Contact Form Message</h2>

        <p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>

        <p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>

        <p><strong>Message:</strong></p>

        <p>" . nl2br(htmlspecialchars($message)) . "</p>

        <hr>

        <p>
            <small>
                Sent from Lalitha's Portfolio Contact Form
            </small>
        </p>
    ";

    $mail->AltBody =
        "New Portfolio Contact Message\n\n" .
        "Name: $name\n" .
        "Email: $email\n\n" .
        "Message:\n$message";

    $mail->send();

    // ================= SUCCESS =================
    echo json_encode([
        "success" => true,
        "message" => "Message sent successfully!"
    ]);

    $conn->close();

} catch (Exception $e) {

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "error" => $e->getMessage()
    ]);
}
?>