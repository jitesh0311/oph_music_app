const userDetailsModel = require("../model/newArtist");
const AdminApplicationStatusService = require("../services/AdminApplicationStatusService");
const { Resend } = require("resend");
const { 
  allDocumentsVerifiedEmail,
  personalDetailsApprovedEmail,
  personalDetailsRejectedEmail,
  professionalDetailsApprovedEmail,
  professionalDetailsRejectedEmail,
  documentationDetailsApprovedEmail,
  documentationDetailsRejectedEmail
} = require('../../utils/emailTemplates');

const resend = new Resend(process.env.RESEND_API_KEY);

const getAllDetailsUnderReview = async (req, res) => {
  try {
    const { ophid } = req.params;
    console.log("Fetching details for OPH_ID:", ophid);

    const userDetails = await userDetailsModel.getUserDetailsByOphId(ophid);
    console.log("User details from DB:", userDetails);

    const professionalDetails =
      await userDetailsModel.getProfessionalDetailsByOphId(ophid);
    console.log("Professional details from DB:", professionalDetails);

    const documentationDetails =
      await userDetailsModel.getDocumentationDetailsByOphId(ophid);
    console.log("Documentation details from DB:", documentationDetails);

    // Check if no data found for all
    if (!userDetails && !professionalDetails && !documentationDetails) {
      return res.status(404).json({
        message:
          "No details found with step_status 'under review' for given OPH ID.",
      });
    }

    const response = {
      userDetails: userDetails || null,
      professionalDetails: professionalDetails || null,
      documentationDetails: documentationDetails || null,
    };

    console.log("Sending response:", JSON.stringify(response, null, 2));

    res.status(200).json(response);
  } catch (error) {
    console.error("Error fetching details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllUserDetailsIfAnyStepUnderReview = async (req, res) => {
  try {
    const userDetails =
      await userDetailsModel.getAllUserDetailsWithAnyStepUnderReview();

    if (!userDetails || userDetails.length === 0) {
      return res.status(404).json({
        message:
          "No user details found with step_status under review in any table",
      });
    }

    res.status(200).json({ userDetails });
  } catch (error) {
    console.error("Error fetching user details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllUserDetailsIfAnyOnboardingStepRejected = async (req, res) => {
  try {
    const userDetails =
      await userDetailsModel.getAllUserDetailsWithAnyRejectedOnboardingStep();
    res.status(200).json({ userDetails: userDetails || [] });
  } catch (error) {
    console.error("Error fetching rejected onboarding artists:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * One table for New Artist: under-review OR rejected-onboarding, with latest Registration payment.
 * Sales roles: rejected-onboarding only (same data as /any-rejected-onboarding).
 */
const getNewArtistUnifiedQueue = async (req, res) => {
  try {
    const role = req.user?.role;
    const salesOnly = role === "sales head" || role === "sales member";
    const userDetails = salesOnly
      ? await userDetailsModel.getAllUserDetailsWithAnyRejectedOnboardingStep()
      : await userDetailsModel.getAllUserDetailsNewArtistUnifiedQueue();
    res.status(200).json({ userDetails: userDetails || [] });
  } catch (error) {
    console.error("Error fetching new artist unified queue:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllSales = async (req, res) => {
  try {
    const userDetails = await userDetailsModel.getAllSales();

    if (!userDetails || userDetails.length === 0) {
      return res.status(404).json({
        message: "No user details found with step_status rejected in any table",
      });
    }

    res.status(200).json({ userDetails });
  } catch (error) {
    console.error("Error fetching user details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateStatus = async (req, res) => {
  const { ophid, Personal, Professional, Documentation } = req.body;

  try {
    console.log(
      "Update Status Request Body:",
      JSON.stringify(req.body, null, 2),
    );
    console.log("OPH ID:", ophid);
    console.log("Personal:", Personal);
    console.log("Professional:", Professional);
    console.log("Documentation:", Documentation);

    if (!ophid) {
      return res.status(400).json({ message: "OPH ID is required" });
    }

    // Use AdminApplicationStatusService to handle all application logic
    // This updates both step tables (user_details, professional_details, documentation_details)
    // and the application_status table in a transaction
    const result =
      await AdminApplicationStatusService.updateMultipleStepStatuses(ophid, {
        Personal,
        Professional,
        Documentation,
      });

    console.log("Update Status Result:", JSON.stringify(result, null, 2));

    // Check application_status table for overall_status
    const db = require("../../DB/connect");
    const [appStatus] = await db.execute(
      "SELECT overall_status FROM application_status WHERE oph_id = ?",
      [ophid],
    );
    const [userDetails] = await db.execute(
      "SELECT email, full_name, step_status, reject_reason FROM user_details WHERE oph_id = ?",
      [ophid],
    );

    if (appStatus[0]?.overall_status === "approved" || appStatus[0]?.overall_status === "completed") {
      console.log("Application approved, sending congratulations email...");
      const userEmail = userDetails[0]?.email;
      const userName = userDetails[0]?.full_name;

      if (userEmail) {
        console.log("Sending onboarding congratulations email to:", userEmail);
        const emailResult = await resend.emails.send({
          from: "OPH Community <creators@ophcommunity.org>",
          to: userEmail,
          subject: "💌 Your All Documents Have Been Successfully Verified!",
          html: allDocumentsVerifiedEmail(userName)
        });
        console.log("Congratulations email sent successfully:", emailResult);
      }

      if(ophid.includes("SA"))
      {
        await userDetailsModel.checkIncomeOfSpecialArtistMod(ophid);
      }

    }

    // Check each table for rejection and approval
    // Skip individual step approval emails if overall is already approved/completed (allDocumentsVerifiedEmail already sent)
    const isFullyApproved = appStatus[0]?.overall_status === "approved" || appStatus[0]?.overall_status === "completed";
    const userEmail = userDetails[0]?.email;
    const userName = userDetails[0]?.full_name;

    // Check personal details
    if (userDetails[0]?.step_status === "rejected" && userEmail) {
      console.log("Personal details rejected, sending email...");
      const emailResult = await resend.emails.send({
        from: "OPH Community <creators@ophcommunity.org>",
        to: userEmail,
        subject: "Action Required: Update Your Personal Details",
        html: personalDetailsRejectedEmail(userName, userDetails[0]?.reject_reason)
      });
      console.log("Personal rejection email sent:", emailResult);
    } else if (userDetails[0]?.step_status === "approved" && userEmail && !isFullyApproved) {
      console.log("Personal details approved, sending email...");
      const emailResult = await resend.emails.send({
        from: "OPH Community <creators@ophcommunity.org>",
        to: userEmail,
        subject: "👤 Your Personal Details Have Been Approved!",
        html: personalDetailsApprovedEmail(userName)
      });
      console.log("Personal approval email sent:", emailResult);
    }

    // Check professional details
    const [professionalDetails] = await db.execute(
      "SELECT step_status, reject_reason FROM professional_details WHERE oph_id = ?",
      [ophid],
    );
    if (professionalDetails[0]?.step_status === "rejected" && userEmail) {
      console.log("Professional details rejected, sending email...");
      const emailResult = await resend.emails.send({
        from: "OPH Community <creators@ophcommunity.org>",
        to: userEmail,
        subject: "Action Required: Update Your Professional Details",
        html: professionalDetailsRejectedEmail(userName, professionalDetails[0]?.reject_reason)
      });
      console.log("Professional rejection email sent:", emailResult);
    } else if (professionalDetails[0]?.step_status === "approved" && userEmail && !isFullyApproved) {
      console.log("Professional details approved, sending email...");
      const emailResult = await resend.emails.send({
        from: "OPH Community <creators@ophcommunity.org>",
        to: userEmail,
        subject: "💼 Your Professional Details Have Been Approved!",
        html: professionalDetailsApprovedEmail(userName)
      });
      console.log("Professional approval email sent:", emailResult);
    }

    // Check documentation details
    const [documentationDetails] = await db.execute(
      "SELECT step_status, reject_reason FROM documentation_details WHERE oph_id = ?",
      [ophid],
    );
    if (documentationDetails[0]?.step_status === "rejected" && userEmail) {
      console.log("Documentation details rejected, sending email...");
      const emailResult = await resend.emails.send({
        from: "OPH Community <creators@ophcommunity.org>",
        to: userEmail,
        subject: "Action Required: Update Your Documentation Details",
        html: documentationDetailsRejectedEmail(userName, documentationDetails[0]?.reject_reason)
      });
      console.log("Documentation rejection email sent:", emailResult);
    } else if (documentationDetails[0]?.step_status === "approved" && userEmail && !isFullyApproved) {
      console.log("Documentation details approved, sending email...");
      const emailResult = await resend.emails.send({
        from: "OPH Community <creators@ophcommunity.org>",
        to: userEmail,
        subject: "🪴 Your Documentation Details Have Been Approved!",
        html: documentationDetailsApprovedEmail(userName)
      });
      console.log("Documentation approval email sent:", emailResult);
    }

    res.status(200).json({
      message: "Statuses updated successfully",
      results: result.results,
    });
  } catch (error) {
    console.error("Error updating statuses:", error);
    console.error("Error stack:", error.stack);
    res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getUserDetailsStepStatus = async (req, res) => {
  const { ophid } = req.params;
  const userDetails = await userDetailsModel.getUserDetailsStepStatus(ophid);
  res.status(200).json({ userDetails });
};

const getProfessionalDetailsStepStatus = async (req, res) => {
  const { ophid } = req.params;
  const professionalDetails =
    await userDetailsModel.getProfessionalDetailsStepStatus(ophid);
  res.status(200).json({ professionalDetails });
};

const getDocumentationDetailsStepStatus = async (req, res) => {
  const { ophid } = req.params;
  const documentationDetails =
    await userDetailsModel.getDocumentationDetailsStepStatus(ophid);
  res.status(200).json({ documentationDetails });
};

const getApplicationStatus = async (req, res) => {
  try {
    const { ophid } = req.params;
    const ApplicationStatusService = require("../../services/application/ApplicationStatusService");
    const db = require("../../DB/connect");
    const connection = await db.getConnection();

    try {
      const applicationStatus =
        await ApplicationStatusService.getApplicationStatus(connection, ophid);
      res.status(200).json({ applicationStatus });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Error fetching application status:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getAllDetailsUnderReview,
  getAllUserDetailsIfAnyStepUnderReview,
  getAllUserDetailsIfAnyOnboardingStepRejected,
  getNewArtistUnifiedQueue,
  updateStatus,
  getAllSales,
  getUserDetailsStepStatus,
  getProfessionalDetailsStepStatus,
  getDocumentationDetailsStepStatus,
  getApplicationStatus,
};
