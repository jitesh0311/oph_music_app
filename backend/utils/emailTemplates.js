/**
 * Email Templates for OPH Community
 * Redesigned to match reference image style
 */

const formatPaymentAmount = (amount) =>
  amount == null || amount === "" ? "N/A" : `₹${amount}`;

const getWhatsAppQuery = (recipientName) => {
  const message = [
    `*Hey ${recipientName || "there"}! \u{1F3B6} Welcome to OPH Community!* \u{1F499}`,
    "",
    "We\u2019re so happy you\u2019re here. No formalities, no scripts. Just say hi, and we\u2019ll take it from there. \u{1F60A}",
    "",
    "Not sure what to write? Just reply with the number or copy the line that fits you best \u{1F447}",
    "",
    "I\u2019m looking for / I want to know more about...",
    "",
    "1\uFE0F\u20E3 Events Participation",
    "",
    "2\uFE0F\u20E3 Independent Artist Membership",
    "",
    "3\uFE0F\u20E3 Specialist Artist Membership",
    "",
    "4\uFE0F\u20E3 Single Services",
    "",
    "5\uFE0F\u20E3 Event Partnership",
    "",
    "6\uFE0F\u20E3 Educator",
    "",
    "7\uFE0F\u20E3 Business Purpose",
    "",
    "\u{1F4AC} You can type in English, Hinglish, or Hindi, whatever feels natural. We\u2019re family, not a helpdesk!",
    "",
    "\u{1F914} Still confused? No worries at all!",
    "",
    "Just tell us \u201CGuide Me\u201D and a team member from OPH Community will connect with you shortly. Until then, take a look around our Events and meet our Artists. Someone there might be your next collaborator! \u{1F3A4}",
    "",
    "https://ophcommunity.com/",
    "",
    "Thank you for messaging us! \u{1F64F}",
  ].join("\n");

  return `phone=918433792947&amp;text=${encodeURIComponent(message)}`;
};

const getEmailTemplate = (headerTitle, headerEmoji, content, recipientName) => {
  const whatsappQuery = getWhatsAppQuery(recipientName);
  console.log("📧 EMAIL TEMPLATE GENERATION");
  console.log("Header Title:", headerTitle);
  console.log("Header Emoji:", headerEmoji);
  console.log("Content Length:", content.length);

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <title>OPH Community</title>
      <style>
        @media only screen and (max-width: 600px) {
          .email-container {
            width: 100% !important;
            max-width: 100% !important;
          }
          .content-padding {
            padding: 20px !important;
          }
          .header-padding {
            padding: 20px !important;
          }
          .footer-padding {
            padding: 20px !important;
          }
          .details-box-padding {
            padding: 15px !important;
          }
          .header-title {
            font-size: 18px !important;
          }
          .header-emoji {
            font-size: 24px !important;
          }
          .details-table td {
            display: block !important;
            width: 100% !important;
            padding: 8px 0 !important;
          }
          .details-table tr {
            display: block !important;
          }
          .footer-links {
            font-size: 12px !important;
            line-height: 1.8 !important;
          }
        }
      </style>
    </head>
    <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f5f5f5" style="width: 100%; background-color: #f5f5f5;">
        <tr>
          <td align="center" style="padding: 20px 10px;">
            <!--[if mso]>
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td>
            <![endif]-->
            <table role="presentation" class="email-container" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width: 100%; max-width: 600px; background-color: #ffffff; border-radius: 8px;">
              
              <!-- Header -->
              <tr>
                <td class="header-padding" bgcolor="#684C9C" style="background-color: #684C9C; background-image: linear-gradient(135deg, #684C9C 0%, #8B6BB8 100%); padding: 30px 24px;">
                  <table width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td>
                        <span class="header-emoji" style="font-size: 32px;">${headerEmoji}</span>
                        <span class="header-title" style="font-size: 22px; font-weight: 600; color: #ffffff;">${headerTitle}</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td class="content-padding" style="padding: 32px 24px; overflow-wrap: anywhere; word-wrap: break-word;">
                  ${content}
                </td>
              </tr>
              
              <!-- Footer -->
              <tr>
                <td class="footer-padding" style="background-color: #f8f9fa; padding: 24px; border-top: 1px solid #e9ecef;">
                  <p style="margin: 0 0 10px 0; font-size: 14px; color: #333333;">
                    <strong style="color: #684C9C;">Regards,</strong><br/>
                    OPH Community<br/>
                    India's First Music Community Platform
                  </p>
                  <p class="footer-links" style="margin: 15px 0 0 0; font-size: 14px; color: #555555;">
                    <a href="mailto:connect@ophcommunity.org" style="color: #5DC9DE; text-decoration: none;">📧 connect@ophcommunity.org</a> | 
                    <a href="https://ophcommunity.org/contact" style="color: #5DC9DE; text-decoration: none;">🌐 Contact Us</a>
                  </p>
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td align="left" style="padding-top: 16px;">
                        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                          <tr>
                            <td align="center" bgcolor="#146B45" style="background-color: #146B45; border-radius: 6px; mso-padding-alt: 12px 18px;">
                              <a href="https://api.whatsapp.com/send/?${whatsappQuery}" style="display: inline-block; padding: 12px 18px; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; line-height: 20px;">Chat with us on WhatsApp</a>
                            </td>
                          </tr>
                        </table>
                        <p style="margin: 8px 0 0; font-size: 13px; line-height: 20px;">
                          <a href="https://web.whatsapp.com/send?${whatsappQuery}" style="color: #146B45; text-decoration: underline;">Open in WhatsApp Web</a>
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              
            </table>
            <!--[if mso]>
            </td></tr></table>
            <![endif]-->
          </td>
        </tr>
      </table>
    </body>
    </html>
  `.replace(/[^\x00-\x7F]/gu, (character) => `&#${character.codePointAt(0)};`);
};

// Contact Form Confirmation Email
const contactFormConfirmationEmail = (
  name,
  email,
  phone,
  instagramHandle,
  description,
) => {
  console.log("\n🌟 CONTACT FORM EMAIL");
  console.log("Name:", name);
  console.log("Email:", email);
  console.log("Phone:", phone);
  console.log("Instagram:", instagramHandle);
  console.log("Description:", description);

  const instagramUsername = String(instagramHandle ?? "")
    .trim()
    .replace(/^@+/, "");
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${name || "there"},</p>
    
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We've successfully received your message and our team will review it and get back to you within <strong>24 hours</strong>.
    </p>
    
    <!-- Details Box -->
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Submission Details:</p>
          
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Name:</td>
              <td style="color: #555555; font-size: 14px;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px;">Phone:</td>
              <td style="color: #555555; font-size: 14px;">${phone}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px;">Instagram ID:</td>
              <td style="color: #555555; font-size: 14px;">${instagramUsername ? `@${instagramUsername}` : "N/A"}</td>
            </tr>
            ${
              description
                ? `
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; vertical-align: top; padding-top: 12px;">Message:</td>
              <td style="color: #555555; font-size: 14px; padding-top: 12px;">${description}</td>
            </tr>
            `
                : ""
            }
          </table>
        </td>
      </tr>
    </table>
    
    <p style="margin: 25px 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">What's Next?</p>
    
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Our team will review your message and get back to you within 24 hours</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Explore upcoming events and competitions and find opportunities to be part of something bigger</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Connect with fellow artists and grow your music community</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Start sharing your music and content with the OPH Community</span>
        </td>
      </tr>
    </table>
    
    <table width="100%" cellpadding="0" cellspacing="0" style="margin: 25px 0;">
      <tr>
        <td style="background-color: #e8f4f8; border-left: 4px solid #5DC9DE; padding: 15px 20px; border-radius: 4px;">
          <p style="margin: 0 0 10px 0; font-size: 14px; color: #684C9C; line-height: 1.6; font-weight: 600;">
            This is just a Beginning of our First Connection ❤️
          </p>
          <p style="margin: 0; font-size: 14px; color: #684C9C; line-height: 1.6;">
            We're excited to have you. Your journey as a member of OPH Community starts here—a place to create, connect, discover, get opportunities, and grow alongside other music artists.
          </p>
        </td>
      </tr>
    </table>
    
    <p style="margin: 25px 0 0 0; font-size: 14px; color: #555555; line-height: 1.6;">
      If you have any questions or need help along the way, our support team is always here for you.
    </p>
  `;

  return getEmailTemplate(
    "Thank you for Reaching out to OPH Community.",
    "🌟",
    content,
    name,
  );
};

// Event Booking Approved Email
const eventBookingApprovedEmail = (userName, transactionId, eventName) => {
  console.log("\n🎉 EVENT BOOKING EMAIL");
  console.log("User Name:", userName);
  console.log("Transaction ID:", transactionId);
  console.log("Event Name:", eventName);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Great news! Your booking for ${eventName || "the event"} has been successfully approved. 🎶
    </p>

    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
     Your place at the event is now confirmed, and you're one step closer to getting your music in front of the right audience.
    </p>
    
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Event Details</p>
          
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            ${eventName ? `<tr style="border-bottom: 1px solid #e9ecef;"><td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Event:</td><td style="color: #555555; font-size: 14px;">${eventName}</td></tr>` : ""}
            <tr style="border-bottom: 1px solid #e9ecef;"><td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction ID:</td><td style="color: #555555; font-size: 14px;">${transactionId}</td></tr>
            <tr><td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td><td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td></tr>
          </table>
        </td>
      </tr>
    </table>
    
    <p style="margin: 25px 0 0 0; font-size: 14px; color: #555555; line-height: 1.6;">
    Keep creating, keep performing, and keep showing the world what your music stands for.
    </p>

    <p style="margin: 25px 0 0 0; font-size: 14px; color: #555555; line-height: 1.6;">
    Your stage is waiting. Go make it yours. ❤️
    </p>
  `;

  return getEmailTemplate("Event Booked Successfully", "🎉", content, userName);
};

// Date Booking Approved Email
const dateBookingApprovedEmail = (userName, transactionId, releaseDate) => {
  console.log("\n🎉 DATE BOOKING EMAIL");
  console.log("User Name:", userName);
  console.log("Transaction ID:", transactionId);
  console.log("Release Date:", releaseDate);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your Blocked Release Date has officially been approved! 🎉 Your date is now secured with OPH Community.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR BOOKING DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Released Date:</td>
              <td style="color: #555555; font-size: 14px;">${releaseDate}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      While you're recording, creating, performing, or working on your next big move — We’re here to support you every step of the way. Let’s make this release unforgettable!
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Looking forward to seeing what you create next.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333; font-weight: 600; line-height: 1.6;">
      Your Song’s Date Is Officially Locked! ❤️
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Release Date Has Been Approved!",
    "📌",
    content,
    userName,
  );
};

// Song Registration Rejected Email
const songRegistrationRejectedEmail = (
  userName,
  transactionId,
  rejectReason,
  amount,
) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve carefully reviewed the payment submitted for your song. Unfortunately, we weren’t able to approve it at this time. Please check the reason provided below and make the necessary changes.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction Id:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId || "N/A"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Payment Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">${formatPaymentAmount(amount)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your song registration cannot move forward until the payment issue is resolved.
      <strong>Please review the payment details and resubmit the payment with the correct transaction ID</strong> to continue.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Don't let a small step hold back a big song. 🎵
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Song Payment Not Approved",
    "⛔️",
    content,
    userName,
  );
};

// Special Artist Song Rejected Email
const specialArtistSongRejectedEmail = (
  userName,
  transactionId,
  rejectReason,
  amount,
) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve completed the review of your song submitted. Unfortunately, the submission could not be approved at this time. 
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction Id:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId || "N/A"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Payment Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">${formatPaymentAmount(amount)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Go through the feedback below, make the required changes, and resubmit for another review if needed.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      A rejection is not the end of your journey. Take the feedback, keep improving, and come back stronger.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      <strong>Your Music is still yours. Keep Hustling. \ud83c\udfb5</strong>
    </p>
  `;

  return getEmailTemplate(
    "Song Payment Not Approved",
    "\u26d4\ufe0f",
    content,
    userName,
  );
};

// Date Booking Rejected Email
const dateBookingRejectedEmail = (
  userName,
  transactionId,
  releaseDate,
  rejectReason,
  amount,
) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve reviewed your date booking request. Unfortunately, the requested date could not be approved.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction Id:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId || "N/A"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Release Date:</td>
              <td style="color: #555555; font-size: 14px;">${releaseDate}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">${formatPaymentAmount(amount)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Please review the reason above to understand what happened and what you can do next.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep going. Your journey doesn’t end with one unavailable date. 🎶
    </p>
  `;
  return getEmailTemplate(
    "Date Payment Not Approved",
    "⛔️",
    content,
    userName,
  );
};

// Song Registration Approved Email
const songRegistrationApprovedEmail = (userName, transactionId) => {
  console.log("\n🎵 SONG REGISTRATION EMAIL");
  console.log("User Name:", userName);
  console.log("Transaction ID:", transactionId);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your song is now officially registered with OPH Community. Thank you for trusting us with your Music.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR SONG STATUS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Transaction Id:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId || "N/A"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Content & Payment:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your Song has successfully passed the content approval process, and your payment has also been approved !
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      You’ve taken an Important step towards your Music Goals. Your music deserves to be heard.🎶
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate("Milestone for your Music!", "❤️", content, userName);
};

// Special Artist Song Approved Email
const specialArtistSongApprovedEmail = (userName, transactionId, songName) => {
  console.log("\n⭐ SPECIAL ARTIST SONG EMAIL");
  console.log("User Name:", userName);
  console.log("Transaction ID:", transactionId);
  console.log("Song Name:", songName);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your Song has Successfully passed our review process and Officially Approved! 🎉
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR SONG STATUS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            ${songName ? `<tr style="border-bottom: 1px solid #e9ecef;"><td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Song:</td><td style="color: #555555; font-size: 14px;">${songName}</td></tr>` : ""}
            <tr style="border-bottom: 1px solid #e9ecef;"><td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction Id:</td><td style="color: #555555; font-size: 14px;">${transactionId || "N/A"}</td></tr>
            <tr><td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td><td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td></tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Another milestone in your musical journey. Keep going — your sound deserves to be heard. ❤️
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep building your Music. Keep pushing your creativity. <strong>Keep being yourself.</strong>
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      <strong>Your music. Your identity. Your journey. 🎵</strong>
    </p>
  `;

  return getEmailTemplate("Your EPK Song Approved!", "🌟", content, userName);
};

// Specialist Artist Song Payment Approved Email
const specialArtistSongPaymentApprovedEmail = (
  userName,
  transactionId,
  amount,
) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your song payment has been officially approved! 🎉
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction ID:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId || "N/A"}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">${formatPaymentAmount(amount)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve carefully reviewed the payment submitted for your song, and we’re pleased to confirm that your payment has been successfully approved.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Thank you for choosing and being part of OPH Community.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep creating. Keep growing. 🎶
    </p>
  `;

  return getEmailTemplate(
    "Your EPK Payment Approved!",
    "✅",
    content,
    userName,
  );
};

// Payment Approved Email
const paymentApprovedEmail = (userName, transactionId, amount) => {
  console.log("\n✅ PAYMENT APPROVED EMAIL");
  console.log("User Name:", userName);
  console.log("Transaction ID:", transactionId);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Good news! Your income withdrawal request has been successfully reviewed and approved. 🕺
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your work created the value. Now it’s time to receive it. ❤️
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR INCOME REQUEST</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Withdrawal ID:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Requested Amount:</td>
              <td style="color: #555555; font-size: 14px;">₹${amount}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      What you earn through your music, your work, and the opportunities you find through the OPH Community is an important part of your journey. We’re happy to see you turning your talent and participation into real earnings.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      This is one of the many things that makes being part of the OPH Community special — create, connect, discover, get opportunities, grow, and earn along the way.💰
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Income Request Is Approved!",
    "✅",
    content,
    userName,
  );
};

// Payment Rejected Email
const paymentRejectedEmail = (
  userName,
  transactionId,
  rejectReason,
  amount,
) => {
  console.log("\n❌ PAYMENT REJECTED EMAIL");
  console.log("User Name:", userName);
  console.log("Transaction ID:", transactionId);
  console.log("Reject Reason:", rejectReason);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve completed the review of your income withdrawal request. At this time, we’re unable to approve it.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR INCOME REQUEST</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Withdrawal ID:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined ⚠️</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 160px;">Requested Amount:</td>
              <td style="color: #555555; font-size: 14px;">${formatPaymentAmount(amount)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Don't worry — this is just a step in the process. 100% always will stay yours.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Please review the reason provided and take the required action before submitting a new withdrawal request.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your journey continues, and we're here to help you keep moving forward. 🎵
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Withdrawal Needs a Quick Check",
    "⚠️",
    content,
    userName,
  );
};

// Personal Details Approved Email
const personalDetailsApprovedEmail = (userName) => {
  console.log("\n✅ PERSONAL DETAILS APPROVED EMAIL");
  console.log("User Name:", userName);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your Personal Details have been successfully reviewed and approved by OPH Community. 🎉
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Verification Status</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Step:</td>
              <td style="color: #555555; font-size: 14px;">Personal Details</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      One more important part of your artist profile is now complete. Your profile is taking shape, and every completed detail helps us understand the artist behind the music.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep going — you're building your artist journey one step at a time. ❤️
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Personal Details Are All Set!",
    "✅",
    content,
    userName,
  );
};

// Personal Details Rejected Email
const personalDetailsRejectedEmail = (userName, rejectReason) => {
  console.log("\n❌ PERSONAL DETAILS REJECTED EMAIL");
  console.log("User Name:", userName);
  console.log("Reject Reason:", rejectReason);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve reviewed the personal details submitted to your OPH Community. So, the information could not be approved. Make the necessary changes, resubmit your details, and keep moving forward.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Verification Status</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Step:</td>
              <td style="color: #555555; font-size: 14px;">Personal Details</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      You’re simply another step toward completing your artist profile. 🎵
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Personal Details Required",
    "👤 ",
    content,
    userName,
  );
};

// Professional Details Approved Email
const professionalDetailsApprovedEmail = (userName) => {
  console.log("\n✅ PROFESSIONAL DETAILS APPROVED EMAIL");
  console.log("User Name:", userName);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your professional details have been successfully reviewed and approved by OPH Community. One more important part of your artist profile is now complete. You’re now one step closer to being complete.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Verification Status</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Step:</td>
              <td style="color: #555555; font-size: 14px;">Professional Details</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your experience, work and journey — this is what makes your artist identity yours.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep building. Keep growing. Keep creating. ❤️
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Professional Details Are All Set!",
    "✅",
    content,
    userName,
  );
};

// Professional Details Rejected Email
const professionalDetailsRejectedEmail = (userName, rejectReason) => {
  console.log("\n❌ PROFESSIONAL DETAILS REJECTED EMAIL");
  console.log("User Name:", userName);
  console.log("Reject Reason:", rejectReason);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve reviewed the Professional details submitted to your OPH Community. So, the information could not be approved. Please review the feedback and make the required changes before resubmitting.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Verification Status</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Step:</td>
              <td style="color: #555555; font-size: 14px;">Professional Details</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Every correction brings your profile one step closer to completion.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep going. Your journey is bigger than one review. 🎶
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Professional Details Required",
    "💼",
    content,
    userName,
  );
};

// Documentation Details Approved Email
const documentationDetailsApprovedEmail = (userName) => {
  console.log("\n✅ DOCUMENTATION DETAILS APPROVED EMAIL");
  console.log("User Name:", userName);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your documentation details have been successfully reviewed and approved by OPH Community. Another important part of your artist profile is now complete. You’re now one step closer to being complete.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Verification Status</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Step:</td>
              <td style="color: #555555; font-size: 14px;">Documentation Details</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Approved ✅</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Thank you for taking the time to complete your details and helping us keep the artist ecosystem genuine and reliable.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      One more step completed. Keep moving forward. ❤️
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Documentation Details Are All Set!",
    "✅",
    content,
    userName,
  );
};

// Documentation Details Rejected Email
const documentationDetailsRejectedEmail = (userName, rejectReason) => {
  console.log("\n❌ DOCUMENTATION DETAILS REJECTED EMAIL");
  console.log("User Name:", userName);
  console.log("Reject Reason:", rejectReason);

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve reviewed the Documentation details submitted to your OPH Community. So, the information could not be approved. Please review the reason provided and submit the required information again.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Your Verification Status</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Step:</td>
              <td style="color: #555555; font-size: 14px;">Documentation Details</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Don't let this step slow you down.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Fix it. Resubmit it. Keep moving. Your music journey continues. 🎵
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "🪪 Documentation Details Required",
    "",
    content,
    userName,
  );
};
// All Documents Verified Email
const allDocumentsVerifiedEmail = (userName) => {
  console.log("\n🎉 ALL DOCUMENTS VERIFIED EMAIL");
  console.log("User Name:", userName);

  const content = `
  <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Great news! All your submitted documents have been successfully verified. The verification process is now complete.
    </p>
    
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">Verification Status</p>
          
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 180px;">👤 Personal Details</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">— Approved ✅</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 180px;">💼 Professional Details</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">— Approved ✅</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 180px;">🪪 Documentation</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">— Approved ✅</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    
    <p style="margin: 30px 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">What’s Next? 🎵</p>
    
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Explore your dashboard and access the features available to you.</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Upload your music and content and start building your artist presence.</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Join upcoming events and competitions and discover new opportunities.</span>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;">
          <span style="color: #5DC9DE; font-size: 18px; font-weight: bold; margin-right: 10px;">•</span>
          <span style="color: #555555; font-size: 14px;">Connect with fellow artists and become part of the OPH music community. ❤️</span>
        </td>
      </tr>
    </table>
    
    <table width="100%" cellpadding="0" cellspacing="0" style="margin: 25px 0;">
      <tr>
        <td style="background-color: #e8f4f8; border-left: 4px solid #5DC9DE; padding: 15px 20px; border-radius: 4px;">
          <p style="margin: 0; font-size: 14px; color: #684C9C; line-height: 1.6;">
            OPH Community is Happy to see you Onboard.<br />
            Your journey has just begun. Keep creating, connecting, and growing with OPH Community.
          </p>
        </td>
      </tr>
    </table>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Documents are Officially Registered",
    "✅",
    content,
    userName,
  );
};

// Forgot Password Email Template
function forgotPasswordEmail(userName, resetLink) {
  console.log("📧 Generating forgot password email template");
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Looks like you requested to reset your Portal Password. No worries—it happens to the best of us! 😊
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Click the button below to create a new password and get back to your account.
    </p>
    <table cellpadding="0" cellspacing="0" border="0" style="margin: 30px 0;">
      <tr>
        <td style="background: linear-gradient(135deg, #684C9C 0%, #8B6BB8 100%); border-radius: 8px; text-align: center;">
          <a href="${resetLink}" style="display: inline-block; padding: 14px 32px; color: #ffffff; text-decoration: none; font-size: 16px; font-weight: 600;">RESET PASSWORD</a>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      If you didn't request this password reset, you can safely ignore this email. This link will expire in 5 minutes, so be sure to reset it soon.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Need help? We're happy to assist - just reach out!
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Let’s Get Back Into Your Account",
    "🤗",
    content,
    userName,
  );
}

// Password Reset Success Email Template
function passwordResetSuccessEmail(userName) {
  console.log("📧 Generating password reset success email template");

  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your OPH Community Artist Portal Password has been successfully reset.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">Password Reset Successful ✅</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Security Note:</td>
              <td style="color: #555555; font-size: 14px;">Your account is now ready to use with your new password.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      If you made this change, you're all set. If you didn't reset your password, please contact the OPH Community Admin Team immediately.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Stay secure. Keep creating. Keep your music live. ❤️
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Password Successfully Updated",
    "😊",
    content,
    userName,
  );
}

// Event Booking Rejected Email
const eventBookingRejectedEmail = (
  userName,
  transactionId,
  rejectReason,
  amount,
) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hey ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’ve reviewed your registration request. Unfortunately, your booking could not be approved at this time. There may be specific reasons for this decision.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction Id:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">₹${amount}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Don’t worry. Kindly review the details and take the necessary action, if required.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Keep creating. Keep applying. Your next opportunity could be the one. 🎵
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Event Payment Not Approved",
    "⛔️",
    content,
    userName,
  );
};

// Signup Payment Approved Email
const signupPaymentApprovedEmail = (userName, transactionId, amount) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Your one-time membership payment has been successfully approved! 🎉
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      This is more than just a payment confirmation — this is the beginning of your journey as a member of the OPH Community. ❤️
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction ID:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Payment Status:</td>
              <td style="color: #2DDA89; font-size: 14px; font-weight: 600;">✅ Approved</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">₹${amount}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      You’ve taken an important step toward being part of a community built for music artists — whether you’re an Independent Artist or a Specialist Artist.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      From here, you can explore the opportunities, connections, and benefits available to you as an OPH Community member.
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Thank you for trusting us and choosing to become a part of our music family. We’re excited to have you with us. 🎵
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333; font-weight: 600; line-height: 1.6;">
      Welcome to the family. Your journey with OPH Community starts now. ❤️🎵
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Your Membership Payment Has Been Approved!",
    "❤️",
    content,
    userName,
  );
};

// Signup Payment Rejected Email
const signupPaymentRejectedEmail = (
  userName,
  transactionId,
  rejectReason,
  amount,
) => {
  const content = `
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #333333;">Hi ${userName || "Artist"},</p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We’re currently unable to confirm your membership payment. It may not have been received or may not yet be visible to us. Don’t worry — this does not mean your membership has been rejected. ❤️
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      There may be an issue with the payment or transaction details. Please check the reason provided below, take the required action, and if the payment was not completed successfully, you can try again.
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8f9fa; border-radius: 8px; margin: 25px 0;">
      <tr>
        <td class="details-box-padding" style="padding: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 16px; font-weight: 600; color: #684C9C;">YOUR PAYMENT DETAILS:</p>
          <table class="details-table" width="100%" cellpadding="8" cellspacing="0" style="width: 100%; table-layout: fixed; overflow-wrap: anywhere; word-wrap: break-word;">
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Transaction ID:</td>
              <td style="color: #555555; font-size: 14px;">${transactionId}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Payment Status:</td>
              <td style="color: #dc3545; font-size: 14px; font-weight: 600;">Declined</td>
            </tr>
            <tr style="border-bottom: 1px solid #e9ecef;">
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px; vertical-align: top;">Reason:</td>
              <td style="color: #555555; font-size: 14px;">${rejectReason || "Not specified"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; color: #333333; font-size: 14px; width: 140px;">Amount:</td>
              <td style="color: #555555; font-size: 14px;">${formatPaymentAmount(amount)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      We want to make sure everything is in place so you can complete your membership and enjoy the benefits of being part of the OPH Community Family. 🎵
    </p>
    <p style="margin: 0 0 20px 0; font-size: 15px; color: #555555; line-height: 1.6;">
      Take care of the required step and try again when you’re ready. We’ll be happy to welcome you into the family. ❤️
    </p>
    <!-- Uncomment below if getEmailTemplate does NOT include the Regards footer:
    <p style="margin: 25px 0 0 0; font-size: 15px; color: #333333; line-height: 1.6;">
      Regards,<br />
      <strong>OPH Community</strong><br />
      <span style="font-size: 13px; color: #777777;">India's  First Music Community Platform</span>
    </p>
    -->
  `;

  return getEmailTemplate(
    "Membership Payment Needs Attention",
    "",
    content,
    userName,
  );
};

module.exports = {
  contactFormConfirmationEmail,
  eventBookingApprovedEmail,
  eventBookingRejectedEmail,
  dateBookingApprovedEmail,
  dateBookingRejectedEmail,
  songRegistrationApprovedEmail,
  songRegistrationRejectedEmail,
  specialArtistSongApprovedEmail,
  specialArtistSongPaymentApprovedEmail,
  specialArtistSongRejectedEmail,
  paymentApprovedEmail,
  paymentRejectedEmail,
  signupPaymentApprovedEmail,
  signupPaymentRejectedEmail,
  personalDetailsApprovedEmail,
  personalDetailsRejectedEmail,
  professionalDetailsApprovedEmail,
  professionalDetailsRejectedEmail,
  documentationDetailsApprovedEmail,
  documentationDetailsRejectedEmail,
  allDocumentsVerifiedEmail,
  forgotPasswordEmail,
  passwordResetSuccessEmail,
};
