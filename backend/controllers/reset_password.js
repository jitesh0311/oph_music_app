const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const user_details = require("../model/reset_password");
const { Resend } = require('resend');
const { passwordResetSuccessEmail } = require('../utils/emailTemplates');

const resend = new Resend(process.env.RESEND_API_KEY);


const resetPassword = async (req, res) => {
  try {
    const { token, new_password } = req.body;

    console.log("Request body:", req.body);

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.SECRET_KEY);
      console.log("Decoded token:", decoded);
    } catch (tokenError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired reset link",
      });
    }

    // Verify token type
    if (decoded.type !== "password_reset") {
      return res.status(401).json({
        success: false,
        message: "Invalid reset token",
      });
    }

    if (!new_password) {
      return res.status(400).json({
        success: false,
        message: "New password is required",
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(new_password, salt);

    console.log("Updating password for ophid:", decoded.id);

    // Update password using ophid from token
    await user_details.updatePassword(decoded.id, hashedPassword);

    // Send confirmation email
    await resend.emails.send({
      from: 'OPH Community <creators@ophcommunity.org>',
      to: decoded.email,
      subject: '🗝️ Your Password Has Been Successfully Reset',
      html: passwordResetSuccessEmail(decoded.name || 'Artist'),
    });

    res.json({
      success: true,
      message: "Password reset successful",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {resetPassword}