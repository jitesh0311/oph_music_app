const express = require("express");
const router = express.Router();
const emailTemplates = require("../utils/emailTemplates");
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

// Test email endpoint
router.post("/test-email", async (req, res) => {
  try {
    const { emailType, recipientEmail, ...params } = req.body;

    if (!emailType || !recipientEmail) {
      return res.status(400).json({
        success: false,
        message: "emailType and recipientEmail are required",
      });
    }

    let htmlContent;
    let subject;

    // Map email types to template functions
    switch (emailType) {
      case "contactFormConfirmation":
        htmlContent = emailTemplates.contactFormConfirmationEmail(
          params.name,
          params.email,
          params.phone,
          params.instagramHandle,
          params.description,
        );
        subject = "💙 OPH Community Received Your Message";
        break;

      case "eventBookingApproved":
        htmlContent = emailTemplates.eventBookingApprovedEmail(
          params.userName,
          params.transactionId,
          params.eventName,
        );
        subject = "Your Event Booking Has Been Approved! 🕺!";
        break;

      case "dateBookingApproved":
        htmlContent = emailTemplates.dateBookingApprovedEmail(
          params.userName,
          params.transactionId,
          params.releaseDate,
        );
        subject = "Date Booking Successful!";
        break;

      case "dateBookingRejected":
        htmlContent = emailTemplates.dateBookingRejectedEmail(
          params.userName,
          params.transactionId,
          params.releaseDate,
          params.rejectReason,
        );
        subject = "Update on Your Date Booking ⚠️";
        break;

      case "songRegistrationApproved":
        htmlContent = emailTemplates.songRegistrationApprovedEmail(
          params.userName,
          params.transactionId,
          params.songName,
        );
        subject = "Song Successfully Registered!";
        break;

      case "songRegistrationRejected":
        htmlContent = emailTemplates.songRegistrationRejectedEmail(
          params.userName,
          params.transactionId,
          params.songName,
          params.rejectReason,
        );
        subject = "Update on Your Song Registration — Payment ⚠️";
        break;

      case "specialArtistSongApproved":
        htmlContent = emailTemplates.specialArtistSongApprovedEmail(
          params.userName,
          params.transactionId,
          params.songName,
        );
        subject = "🎶 Your Song Is Officially Registered with OPH Community!";
        break;

      case "specialArtistSongRejected":
        htmlContent = emailTemplates.specialArtistSongRejectedEmail(
          params.userName,
          params.transactionId,
          params.rejectReason,
          params.amount,
        );
        subject = "Update on Your Special Artist Song — Payment ⚠️";
        break;

      case "paymentApproved":
        htmlContent = emailTemplates.paymentApprovedEmail(
          params.userName,
          params.transactionId,
          params.amount,
        );
        subject = "Payment Approved!";
        break;

      case "paymentRejected":
        htmlContent = emailTemplates.paymentRejectedEmail(
          params.userName,
          params.transactionId,
          params.rejectReason,
          params.amount,
        );
        subject = "Payment Rejected";
        break;

      case "eventBookingRejected":
        htmlContent = emailTemplates.eventBookingRejectedEmail(
          params.userName,
          params.transactionId,
          params.rejectReason,
          params.amount,
        );
        subject = "Update on Your Event Booking — Payment ⚠️";
        break;

      case "signupPaymentApproved":
        htmlContent = emailTemplates.signupPaymentApprovedEmail(
          params.userName,
          params.transactionId,
          params.amount,
        );
        subject = "Signup Payment Approved!";
        break;

      case "signupPaymentRejected":
        htmlContent = emailTemplates.signupPaymentRejectedEmail(
          params.userName,
          params.transactionId,
          params.rejectReason,
          params.amount,
        );
        subject = "Signup Payment Rejected";
        break;

      case "personalDetailsApproved":
        htmlContent = emailTemplates.personalDetailsApprovedEmail(
          params.userName,
        );
        subject = "Personal Details Approved!";
        break;

      case "personalDetailsRejected":
        htmlContent = emailTemplates.personalDetailsRejectedEmail(
          params.userName,
          params.rejectReason,
        );
        subject = "Personal Details Rejected";
        break;

      case "professionalDetailsApproved":
        htmlContent = emailTemplates.professionalDetailsApprovedEmail(
          params.userName,
        );
        subject = "Professional Details Approved!";
        break;

      case "professionalDetailsRejected":
        htmlContent = emailTemplates.professionalDetailsRejectedEmail(
          params.userName,
          params.rejectReason,
        );
        subject = "Professional Details Rejected";
        break;

      case "documentationDetailsApproved":
        htmlContent = emailTemplates.documentationDetailsApprovedEmail(
          params.userName,
        );
        subject = "Documentation Details Approved!";
        break;

      case "documentationDetailsRejected":
        htmlContent = emailTemplates.documentationDetailsRejectedEmail(
          params.userName,
          params.rejectReason,
        );
        subject = "Documentation Details Rejected";
        break;

      case "allDocumentsVerified":
        htmlContent = emailTemplates.allDocumentsVerifiedEmail(params.userName);
        subject = "Congratulations! Your Documents are Verified";
        break;

      case "forgotPassword":
        htmlContent = emailTemplates.forgotPasswordEmail(
          params.userName,
          params.resetLink,
        );
        subject = "Reset Your Password";
        break;

      case "passwordResetSuccess":
        htmlContent = emailTemplates.passwordResetSuccessEmail(params.userName);
        subject = "Password Reset Successful";
        break;

      default:
        return res.status(400).json({
          success: false,
          message: `Unknown email type: ${emailType}`,
        });
    }

    // Send email via Resend
    await resend.emails.send({
      from: process.env.EMAIL_FROM || "onboarding@resend.dev",
      to: recipientEmail,
      subject,
      html: htmlContent,
    });

    res.json({
      success: true,
      message: `Email (${emailType}) sent successfully to ${recipientEmail}`,
      emailType,
      recipient: recipientEmail,
    });
  } catch (error) {
    console.error("Email sending error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send email",
      error: error.message,
    });
  }
});

// Batch test email endpoint
router.post("/test-email-batch", async (req, res) => {
  try {
    const { emails } = req.body;

    if (!Array.isArray(emails) || emails.length === 0) {
      return res.status(400).json({
        success: false,
        message: "emails array is required and must not be empty",
      });
    }

    const results = [];
    const errors = [];

    for (const emailRequest of emails) {
      try {
        const { emailType, recipientEmail, ...params } = emailRequest;

        if (!emailType || !recipientEmail) {
          errors.push({
            emailType,
            recipient: recipientEmail,
            error: "emailType and recipientEmail are required",
          });
          continue;
        }

        let htmlContent;
        let subject;

        // Map email types to template functions
        switch (emailType) {
          case "contactFormConfirmation":
            htmlContent = emailTemplates.contactFormConfirmationEmail(
              params.name,
              params.email,
              params.phone,
              params.instagramHandle,
              params.description,
            );
            subject = "💙 OPH Community Received Your Message";
            break;

          case "eventBookingApproved":
            htmlContent = emailTemplates.eventBookingApprovedEmail(
              params.userName,
              params.transactionId,
              params.eventName,
            );
            subject = "Your Event Booking Has Been Approved! 🕺!";
            break;

          case "eventBookingRejected":
            htmlContent = emailTemplates.eventBookingRejectedEmail(
              params.userName,
              params.transactionId,
              params.rejectReason,
              params.amount,
            );
            subject = "Update on Your Event Booking — Payment ⚠️";
            break;

          case "dateBookingApproved":
            htmlContent = emailTemplates.dateBookingApprovedEmail(
              params.userName,
              params.transactionId,
              params.releaseDate,
            );
            subject = "Date Booking Successful!";
            break;

          case "dateBookingRejected":
            htmlContent = emailTemplates.dateBookingRejectedEmail(
              params.userName,
              params.transactionId,
              params.releaseDate,
              params.rejectReason,
            );
            subject = "Update on Your Date Booking ⚠️";
            break;

          case "songRegistrationApproved":
            htmlContent = emailTemplates.songRegistrationApprovedEmail(
              params.userName,
              params.transactionId,
              params.songName,
            );
            subject = "Song Successfully Registered!";
            break;

          case "songRegistrationRejected":
            htmlContent = emailTemplates.songRegistrationRejectedEmail(
              params.userName,
              params.transactionId,
              params.songName,
              params.rejectReason,
            );
            subject = "Update on Your Song Registration — Payment ⚠️";
            break;

          case "specialArtistSongApproved":
            htmlContent = emailTemplates.specialArtistSongApprovedEmail(
              params.userName,
              params.transactionId,
              params.songName,
            );
            subject = "🎶 Your Song Is Officially Registered with OPH Community!";
            break;

          case "specialArtistSongRejected":
            htmlContent = emailTemplates.specialArtistSongRejectedEmail(
              params.userName,
              params.transactionId,
              params.rejectReason,
              params.amount,
            );
            subject = "Update on Your Special Artist Song — Payment ⚠️";
            break;

          case "paymentApproved":
            htmlContent = emailTemplates.paymentApprovedEmail(
              params.userName,
              params.transactionId,
              params.amount,
            );
            subject = "Payment Approved!";
            break;

          case "paymentRejected":
            htmlContent = emailTemplates.paymentRejectedEmail(
              params.userName,
              params.transactionId,
              params.rejectReason,
              params.amount,
            );
            subject = "Payment Rejected";
            break;

          case "signupPaymentApproved":
            htmlContent = emailTemplates.signupPaymentApprovedEmail(
              params.userName,
              params.transactionId,
              params.amount,
            );
            subject = "Signup Payment Approved!";
            break;

          case "signupPaymentRejected":
            htmlContent = emailTemplates.signupPaymentRejectedEmail(
              params.userName,
              params.transactionId,
              params.rejectReason,
              params.amount,
            );
            subject = "Signup Payment Rejected";
            break;

          case "personalDetailsApproved":
            htmlContent = emailTemplates.personalDetailsApprovedEmail(
              params.userName,
            );
            subject = "Personal Details Approved!";
            break;

          case "personalDetailsRejected":
            htmlContent = emailTemplates.personalDetailsRejectedEmail(
              params.userName,
              params.rejectReason,
            );
            subject = "Personal Details Rejected";
            break;

          case "professionalDetailsApproved":
            htmlContent = emailTemplates.professionalDetailsApprovedEmail(
              params.userName,
            );
            subject = "Professional Details Approved!";
            break;

          case "professionalDetailsRejected":
            htmlContent = emailTemplates.professionalDetailsRejectedEmail(
              params.userName,
              params.rejectReason,
            );
            subject = "Professional Details Rejected";
            break;

          case "documentationDetailsApproved":
            htmlContent = emailTemplates.documentationDetailsApprovedEmail(
              params.userName,
            );
            subject = "Documentation Details Approved!";
            break;

          case "documentationDetailsRejected":
            htmlContent = emailTemplates.documentationDetailsRejectedEmail(
              params.userName,
              params.rejectReason,
            );
            subject = "Documentation Details Rejected";
            break;

          case "allDocumentsVerified":
            htmlContent = emailTemplates.allDocumentsVerifiedEmail(
              params.userName,
            );
            subject = "Congratulations! Your Documents are Verified";
            break;

          case "forgotPassword":
            htmlContent = emailTemplates.forgotPasswordEmail(
              params.userName,
              params.resetLink,
            );
            subject = "Reset Your Password";
            break;

          case "passwordResetSuccess":
            htmlContent = emailTemplates.passwordResetSuccessEmail(
              params.userName,
            );
            subject = "Password Reset Successful";
            break;

          default:
            errors.push({
              emailType,
              recipient: recipientEmail,
              error: `Unknown email type: ${emailType}`,
            });
            continue;
        }

        // Send email via Resend
        await resend.emails.send({
          from: process.env.EMAIL_FROM || "onboarding@resend.dev",
          to: recipientEmail,
          subject,
          html: htmlContent,
        });

        results.push({
          success: true,
          emailType,
          recipient: recipientEmail,
        });
      } catch (error) {
        errors.push({
          emailType: emailRequest.emailType,
          recipient: emailRequest.recipientEmail,
          error: error.message,
        });
      }
    }

    res.json({
      success: errors.length === 0,
      totalRequests: emails.length,
      successCount: results.length,
      failureCount: errors.length,
      results,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error("Batch email sending error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to process batch email request",
      error: error.message,
    });
  }
});

module.exports = router;
