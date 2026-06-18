package com.hldp.backend.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Async
    public void sendWelcomeEmail(String toEmail, String userName) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("Welcome to HLDP!");

            String htmlContent = "<html>" +
                    "<body style='font-family: Arial, sans-serif; background-color: #f6f9fc; padding: 20px; margin: 0;'>"
                    +
                    "  <div style='max-width: 600px; margin: auto; background: white; border-radius: 12px; overflow: hidden; shadow: 0 4px 6px rgba(0,0,0,0.1);'>"
                    +
                    "    <div style='background: linear-gradient(135deg, #2ecc71, #27ae60); padding: 40px; text-align:center; color: white;'>"
                    +
                    "      <h1 style='margin: 0; font-size: 32px; font-weight: 800;'>Welcome to HLDP</h1>" +
                    "      <p style='margin: 10px 0 0; font-size: 18px; opacity: 0.9;'>Freshness Delivered to Your Doorstep</p>"
                    +
                    "    </div>" +
                    "    <div style='padding: 40px; color: #333; line-height: 1.6;'>" +
                    "      <h2 style='color: #2c3e50; font-size: 24px; margin-top: 0;'>Hello " + userName + ",</h2>" +
                    "      <p>We are absolutely thrilled to have you join the <b>HLDP community</b>!</p>" +
                    "      <p>Whether you're craving a gourmet meal or need fresh groceries for your kitchen, HLDP is here to make your life simpler and more delicious.</p>"
                    +
                    "      <h3 style='color: #27ae60; margin-top: 30px;'>What's waiting for you:</h3>" +
                    "      <ul style='padding-left: 20px;'>" +
                    "        <li style='margin-bottom: 10px;'><b>Gourmet Dining:</b> Order from the best local restaurants.</li>"
                    +
                    "        <li style='margin-bottom: 10px;'><b>Fresh Groceries:</b> Hand-picked essentials delivered instantly.</li>"
                    +
                    "        <li style='margin-bottom: 10px;'><b>Real-time Tracking:</b> Know exactly where your order is.</li>"
                    +
                    "        <li style='margin-bottom: 10px;'><b>Exclusive Deals:</b> Save more on every order.</li>" +
                    "      </ul>" +
                    "      <div style='text-align: center; margin: 40px 0;'>" +
                    "        <a href='http://localhost:3000' style='background: #2ecc71; color: white; padding: 16px 32px; border-radius: 30px; text-decoration: none; font-weight: bold; font-size: 18px; display: inline-block; transition: background 0.3s ease;'>Start Ordering Now</a>"
                    +
                    "      </div>" +
                    "      <p style='margin-bottom: 5px;'>Happy ordering!</p>" +
                    "      <p style='color: #2c3e50; font-weight: bold; margin-top: 0;'>The HLDP Team</p>" +
                    "    </div>" +
                    "    <div style='background: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee;'>"
                    +
                    "      © 2026 HLDP Platform. Locally sourced code for your convenience." +
                    "    </div>" +
                    "  </div>" +
                    "</body>" +
                    "</html>";

            helper.setText(htmlContent, true);

            System.out.println("Attempting to send HTML welcome email to: " + toEmail);
            mailSender.send(message);
            System.out.println("SUCCESS: HTML welcome email sent successfully to " + toEmail);
        } catch (MessagingException e) {
            handleEmailError(toEmail, "welcome", e);
        } catch (Exception e) {
            handleEmailError(toEmail, "welcome", e);
        }
    }

    @Async
    public void sendForgotPasswordEmail(String toEmail, String userName, String resetLink) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("Reset Your HLDP Password");

            String htmlContent = "<html>" +
                    "<body style='font-family: Arial, sans-serif; background-color: #f6f9fc; padding: 20px; margin: 0;'>"
                    +
                    "  <div style='max-width: 500px; margin: auto; background: white; border-radius: 12px; overflow: hidden;'>"
                    +
                    "    <div style='background: #2c3e50; padding: 30px; text-align:center; color: white;'>" +
                    "      <h1 style='margin: 0; font-size: 24px;'>Password Reset</h1>" +
                    "    </div>" +
                    "    <div style='padding: 40px; color: #333; line-height: 1.6;'>" +
                    "      <h2 style='font-size: 20px; margin-top: 0;'>Hello " + userName + ",</h2>" +
                    "      <p>We received a request to reset your password for your HLDP account. If you didn't make this request, you can safely ignore this email.</p>"
                    +
                    "      <p>To reset your password, please click the button below:</p>" +
                    "      <div style='text-align: center; margin: 35px 0;'>" +
                    "        <a href='" + resetLink
                    + "' style='background: #3b8f03; color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;'>Reset Password</a>"
                    +
                    "      </div>" +
                    "      <p style='font-size: 14px; color: #666;'>This link will expire in 1 hour.</p>" +
                    "      <hr style='border: 0; border-top: 1px solid #eee; margin: 30px 0;'>" +
                    "      <p style='font-size: 13px; color: #999;'>If you're having trouble clicking the button, copy and paste the link below into your web browser:</p>"
                    +
                    "      <p style='font-size: 12px; color: #3b8f03; word-break: break-all;'>" + resetLink + "</p>" +
                    "    </div>" +
                    "  </div>" +
                    "</body>" +
                    "</html>";

            helper.setText(htmlContent, true);

            System.out.println("Attempting to send HTML forgot password email to: " + toEmail);
            mailSender.send(message);
            System.out.println("SUCCESS: HTML forgot password email sent successfully to " + toEmail);
        } catch (MessagingException e) {
            handleEmailError(toEmail, "forgot password", e);
        } catch (Exception e) {
            handleEmailError(toEmail, "forgot password", e);
        }
    }

    @Async
    public void sendOtpEmail(String toEmail, String otp) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(toEmail);
            helper.setSubject("Your HLDP Verification Code");

            String htmlContent = "<html>" +
                    "<body style='font-family: Arial, sans-serif; background-color: #f4f7f6; padding: 20px; margin: 0;'>" +
                    "  <div style='max-width: 500px; margin: auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border-top: 8px solid #000000;'>" +
                    "    <div style='padding: 50px; text-align: center;'>" +
                    "      <div style='background-color: #f8f9fa; display: inline-block; padding: 20px; border-radius: 25px; margin-bottom: 30px;'>" +
                    "        <img src='https://cdn-icons-png.flaticon.com/512/3064/3064197.png' width='60' height='60' alt='Verify'>" +
                    "      </div>" +
                    "      <h1 style='color: #000000; font-size: 28px; font-weight: 900; margin-bottom: 10px;'>Verify Your Email</h1>" +
                    "      <p style='color: #6c757d; font-size: 16px; font-weight: 500; margin-bottom: 40px;'>Please use the following verification code to complete your signup process.</p>" +
                    "      <div style='background-color: #f1f3f5; padding: 20px; border-radius: 15px; display: inline-block; border: 2px dashed #dee2e6;'>" +
                    "        <span style='font-family: monospace; font-size: 36px; font-weight: 900; letter-spacing: 10px; color: #000000;'>" + otp + "</span>" +
                    "      </div>" +
                    "      <p style='color: #adb5bd; font-size: 13px; margin-top: 40px; font-weight: 600;'>This code will expire in 5 minutes. Do not share it with anyone.</p>" +
                    "    </div>" +
                    "    <div style='background-color: #000000; padding: 20px; text-align: center; color: #ffffff; font-size: 12px; font-weight: bold;'>" +
                    "      HLDP &bull; Fast & Fresh Delivery" +
                    "    </div>" +
                    "  </div>" +
                    "</body>" +
                    "</html>";

            helper.setText(htmlContent, true);

            System.out.println("Attempting to send OTP email to: " + toEmail);
            mailSender.send(message);
            System.out.println("SUCCESS: OTP email sent successfully to " + toEmail);
        } catch (MessagingException e) {
            handleEmailError(toEmail, "OTP", e);
        } catch (Exception e) {
            handleEmailError(toEmail, "OTP", e);
        }
    }

    private void handleEmailError(String toEmail, String type, Exception e) {
        System.err.println("FAILURE: Error sending " + type + " email to " + toEmail);
        System.err.println("Error Message: " + e.getMessage());
        System.err.println(
                "Common causes: Incorrect SMTP credentials, App Password required for Gmail, or Firewall/ISP blocking port 587.");
        // e.printStackTrace();
    }
}
