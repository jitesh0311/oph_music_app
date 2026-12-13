import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  getDocumentationDetails,
  updateDocumentationDetails,
} from "../../API/profile";
import ProfileFormHeader from "../components/ProfileFormHeader";
import Loading from "../../../../components/Loading";
import { useArtist } from "../../API/ArtistContext";
import MusicBg from "../../../../../public/assets/images/music_bg.png";
import Elipse from "../../../../../public/assets/images/elipse2.png";
import axiosApi from "../../../../conf/axios";
import FilterSelect from "../../../../components/FilterSelect/FilterSelect";
import CustomVideoPlayer from "../../../../components/CustomVideoPlayer/CustomVideoPlayer";
import SignatureCanvas from "react-signature-canvas";
// import { fetchVideoForScreen } from "../../../../utils/fetchVideo";
import MembershipForm from "../MembershipFrom";
import { useLocation } from "react-router-dom";
// Removed hardcoded banking array - now fetched from API

const DocumentationDetailsForm = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { headers, ophid } = useArtist();
  const location = useLocation();
  const user_type = location.state?.user_type;

  // Only show the blocking loader while actually fetching/submitting.
  const [loading, setLoading] = useState(false);

  const [banks, setBanks] = useState([]);
  const signatureCanvasRef = useRef(null);
  const signatureCanvasContainerRef = useRef(null);

  // Function to fetch banks from API
  const fetchBanks = useCallback(async () => {
    try {
      const response = await axiosApi.get("/get_banks");
      if (response.data.success) {
        setBanks(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching banks:", error);
      toast.error("Failed to load banks list");
    }
  }, []);
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showMembershipForm, setShowMembershipForm] = useState(false);
  const [rejectReason, setRejectReason] = useState("");

  const fetchPageMedia = async () => {
    try {
      const response = await axiosApi.get(
        "/page-media?page_name=documentation_details",
      );
      if (response.data.success && response.data.data) {
        setVideo(response.data.data.video_url);
        setThumbnail(response.data.data.thumbnail_url);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const [formData, setFormData] = useState({
    aadharFront: null,
    aadharBack: null,
    panFront: null,
    panBack: null,
    signature: null,
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifscCode: "",
    agreementAccepted: false,
    step_status: "",
    reject_reason: "",
  });

  const [checkSimilarData, setcheckSimilarData] = useState({
    aadharFront: null,
    aadharBack: null,
    panFront: null,
    panBack: null,
    signature: null,
    bankName: "",
    accountHolder: "",
    accountNumber: "",
    ifscCode: "",
    agreementAccepted: false,
    step_status: "",
    reject_reason: "",
  });
  const [videoUrl, setVideoUrl] = useState(null);

  // useEffect(() => {
  //   const loadVideo = async () => {
  //     const url = await fetchVideoForScreen("documentation_video");
  //     setVideoUrl(url);
  //   };
  //   loadVideo();
  // }, []);

  const fetchDocumentationDetails = useCallback(async () => {
    if (!ophid) {
      console.warn("No OPH_ID provided to fetch documentation details");
      return;
    }
    if (!headers?.Authorization) {
      console.warn("No authorization headers available");
      return;
    }

    setLoading(true);
    try {
      const response = await getDocumentationDetails(headers, ophid);
      console.log("Documentation details response:", response);

      if (response.success) {
        // Handle both array and single object responses
        const data = Array.isArray(response.data)
          ? response.data
          : [response.data];

        if (data.length > 0) {
          const doc = data[0];
          // BankName is now stored as string directly
          const BankName = doc.BankName || doc.bank_name || "";

          const aadharFrontFile =
            doc.AadharFrontURL || doc.aadhar_front_url
              ? await urlToFile(
                  doc.AadharFrontURL || doc.aadhar_front_url,
                  "aadhar-front.png",
                )
              : null;
          const aadharBackFile =
            doc.AadharBackURL || doc.aadhar_back_url
              ? await urlToFile(
                  doc.AadharBackURL || doc.aadhar_back_url,
                  "aadhar-back.png",
                )
              : null;
          const panFrontFile =
            doc.PanFrontURL || doc.pan_front_url
              ? await urlToFile(
                  doc.PanFrontURL || doc.pan_front_url,
                  "pan-front.png",
                )
              : null;
          const signatureFile =
            doc.SignatureImageURL || doc.signature_image_url
              ? await urlToFile(
                  doc.SignatureImageURL || doc.signature_image_url,
                  "signature.png",
                )
              : null;

          const baseForm = {
            aadharFront: aadharFrontFile
              ? {
                  file: aadharFrontFile,
                  preview: doc.AadharFrontURL || doc.aadhar_front_url,
                }
              : null,
            aadharBack: aadharBackFile
              ? {
                  file: aadharBackFile,
                  preview: doc.AadharBackURL || doc.aadhar_back_url,
                }
              : null,
            panFront: panFrontFile
              ? {
                  file: panFrontFile,
                  preview: doc.PanFrontURL || doc.pan_front_url,
                }
              : null,
            signature: signatureFile
              ? {
                  file: signatureFile,
                  preview: doc.SignatureImageURL || doc.signature_image_url,
                }
              : null,
            bankName: BankName,
            accountHolder:
              doc.AccountHolderName || doc.account_holder_name || "",
            accountNumber: doc.AccountNumber || doc.account_number || "",
            ifscCode: doc.IFSCCode || doc.ifsc_code || "",
            agreementAccepted:
              doc.AgreementAccepted || doc.agreement_accepted || false,
            step_status: doc.step_status || "",
            reject_reason: doc.reject_reason || "",
          };

          setFormData(baseForm);
          setcheckSimilarData(baseForm);

          if (doc.reject_reason != null) {
            setRejectReason(doc.reject_reason);
          }
        } else {
          console.log("No documentation details found for this user");
        }
      } else {
        console.error(
          "Failed to fetch documentation details:",
          response.message,
        );
        toast.error(
          response.message || "Failed to fetch documentation details",
        );
      }
    } catch (error) {
      console.error("Error fetching documentation details:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to fetch documentation details";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [ophid, headers]);

  useEffect(() => {
    fetchDocumentationDetails();
  }, [fetchDocumentationDetails]);

  // Fetch banks when component mounts
  useEffect(() => {
    fetchBanks();
    fetchPageMedia();
  }, [fetchBanks]);

  // Fix canvas coordinate offset by ensuring canvas dimensions match displayed size
  useEffect(() => {
    const updateCanvasSize = () => {
      if (signatureCanvasRef.current && signatureCanvasContainerRef.current) {
        const canvas = signatureCanvasRef.current.getCanvas();
        const container = signatureCanvasContainerRef.current;

        if (!canvas || !container) return;

        // Get the actual displayed size (accounting for device pixel ratio)
        const rect = container.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const displayWidth = Math.floor(rect.width);
        const displayHeight = 150; // Fixed height

        // Set canvas internal dimensions to match displayed size
        // This ensures 1:1 mapping between mouse/touch coordinates and canvas coordinates
        if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
          canvas.width = displayWidth;
          canvas.height = displayHeight;

          // Scale the context to account for device pixel ratio for crisp rendering
          const ctx = canvas.getContext("2d");
          ctx.scale(1, 1); // Reset scale
        }
      }
    };

    // Update on mount
    const timeoutId = setTimeout(updateCanvasSize, 50);

    // Update on window resize
    window.addEventListener("resize", updateCanvasSize);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      clearTimeout(timeoutId);
    };
  }, []);

  const parseString = (accept) => {
    if (accept === "false") {
      return 0;
    } else {
      return 1;
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileUpload = (name, file) => {
    if (file) {
      // Check file type and size
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!allowedTypes.includes(file.type)) {
        toast.error("Only JPG, JPEG, and PNG files are allowed");
        return;
      }

      if (file.size > maxSize) {
        toast.error("File size must be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData((prev) => ({
          ...prev,
          [name]: {
            file: file,
            preview: e.target.result,
          },
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = signatureCanvasRef.current;
    setFormData((prev) => ({
      ...prev,
      signature: canvas.toDataURL(),
    }));
  };

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current;
    canvas.clear();
    setFormData((prev) => ({
      ...prev,
      signature: null,
    }));
  };
  const urlToFile = async (url, filename) => {
    const response = await fetch(url);
    const blob = await response.blob();
    return new File([blob], filename, { type: blob.type });
  };

  const checkSimilarity = () => {
    let isSimilarity = false;

    if (
      formData.aadharFront?.file === checkSimilarData.aadharFront?.file &&
      formData.aadharFront?.preview === checkSimilarData.aadharFront?.preview &&
      formData.aadharBack?.file === checkSimilarData.aadharBack?.file &&
      formData.aadharBack?.preview === checkSimilarData.aadharBack?.preview &&
      formData.panFront?.file === checkSimilarData.panFront?.file &&
      formData.panFront?.preview === checkSimilarData.panFront?.preview &&
      formData.signature?.file === checkSimilarData.signature?.file &&
      formData.signature?.preview === checkSimilarData.signature?.preview &&
      formData.bankName === checkSimilarData.bankName &&
      formData.accountHolder === checkSimilarData.accountHolder &&
      formData.accountNumber === checkSimilarData.accountNumber &&
      formData.ifscCode === checkSimilarData.ifscCode &&
      formData.agreementAccepted === checkSimilarData.agreementAccepted
    ) {
      toast.error("Please check rejection reason and make update");
      isSimilarity = true;
    }
    return isSimilarity;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Validation checks
    if (!formData.aadharFront) {
      toast.error("Please upload Aadhar Front");
      setLoading(false);
      return;
    }
    if (!formData.aadharBack) {
      toast.error("Please upload Aadhar Back");
      setLoading(false);
      return;
    }

    if (!formData.signature) {
      toast.error("Please provide your signature");
      setLoading(false);
      return;
    }

    if (!formData.bankName) {
      toast.error("Please select your bank");
      setLoading(false);
      return;
    }

    if (!formData.accountHolder) {
      toast.error("Please enter account holder name");
      setLoading(false);
      return;
    }

    if (!formData.accountNumber) {
      toast.error("Please enter account number");
      setLoading(false);
      return;
    }

    if (!formData.ifscCode) {
      toast.error("Please enter IFSC code");
      setLoading(false);
      return;
    }

    if (!formData.agreementAccepted) {
      toast.error("Please accept the agreement");
      setLoading(false);
      return;
    }

    if (formData.step_status === "rejected") {
      const result = checkSimilarity();
      if (result) {
        setLoading(false);
        return;
      }
    }

    try {
      const formDataToSend = new FormData();

      // Handle signature separately
      if (formData.signature) {
        try {
          if (typeof formData.signature === "string") {
            const blob = await fetch(formData.signature).then((res) =>
              res.blob(),
            );

            const randomString = Math.random().toString(36).substring(2, 10);
            const fileName = `signature_${randomString}.png`;

            formDataToSend.append("SignatureImageURL", blob, fileName);
          } else if (formData.signature?.file instanceof File) {
            formDataToSend.append("SignatureImageURL", formData.signature.file);
          } else if (typeof formData.signature?.preview === "string") {
            formDataToSend.append(
              "SignatureImageURL",
              formData.signature.preview,
            );
          }
        } catch (error) {
          console.error("Error appending signature to FormData:", error);
        }
      }

      // Handle other document files
      const documentFields = {
        AadharFrontURL: formData.aadharFront,
        AadharBackURL: formData.aadharBack,
        PanFrontURL: formData.panFront,
        PanBackURL: formData.panBack,
      };

      for (const [field, data] of Object.entries(documentFields)) {
        if (data?.file) {
          formDataToSend.append(field, data.file);
        } else if (
          data?.preview &&
          typeof data.preview === "string" &&
          data.preview.startsWith("http")
        ) {
          const response = await fetch(data.preview);
          const blob = await response.blob();
          formDataToSend.append(field, blob, `${field}.png`);
        }
      }

      // Validate bank name
      if (!formData.bankName) {
        toast.error("Please select a bank");
        return;
      }

      // Append bank details
      formDataToSend.append("OPH_ID", ophid);
      formDataToSend.append("BankName", formData.bankName);
      formDataToSend.append("AccountHolderName", formData.accountHolder);
      formDataToSend.append("AccountNumber", formData.accountNumber);
      formDataToSend.append("IFSCCode", formData.ifscCode);
      formDataToSend.append("AgreementAccepted", formData.agreementAccepted);
      let stepPath;
      if (
        formData.step_status === "under review" ||
        formData.step_status === null
      ) {
        stepPath = "/auth/membership-form";
      } else if (formData.step_status === "rejected") {
        stepPath = `/auth/profile-status`;
      }
      formDataToSend.append("step", stepPath);

      const formDataObj = {};
      formDataToSend.forEach((value, key) => {
        formDataObj[key] = value;
      });

      const response = await updateDocumentationDetails(
        formDataToSend,
        headers,
      );
      const res = await axiosApi.post(`/increment-count/${ophid}`);

      if (response.success) {
        toast.success("Documentation details updated successfully");
        const path = `${response.step}`;
        navigate(path, {
          state: {
            user_type: user_type,
            backPath: "/auth/create-profile/documentation-details",
          },
        });
        // setShowMembershipForm(true); // Show MembershipForm
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update documentation details",
      );
    } finally {
      setLoading(false);
    }
  };

  // Rest of the component remains the same, but add ProfileFormHeader:
  return (
    <div className="relative bg-cover bg-center">
      {loading && (
        <div className="fixed inset-0 bg-black/80 flex flex-col items-center justify-center z-50">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
          <p className="mt-4 text-cyan-400 text-center">
            📑 A few final steps before you become part of the family.
          </p>
        </div>
      )}

      <img
        src={MusicBg}
        className="absolute top-[50%] -z-10 inset-0 md:top-[20%]"
        alt=""
        srcSet=""
      />
      <img
        src={Elipse}
        className="absolute top-[50%] -z-10 inset-0 w-[30%] md:top-[20%]"
        alt=""
        srcSet=""
      />
      <div className="min-h-screen z-10  bg-opacity-70 text-white p-6">
        <ProfileFormHeader title="DOCUMENTATION DETAILS" />
        <div className="min-h-[calc(100vh-70px)] mt-20  text-white p-6 flex flex-col items-center mx-auto">
          {video && (
            <div className="relative flex justify-center mb-6 w-full max-w-[800px] mx-auto sm:rounded-lg rounded-3xl overflow-hidden">
              <CustomVideoPlayer
                src={video}
                poster={thumbnail || undefined}
                className="w-full h-[50vh] bg-black"
                pauseOtherVideos={true}
                allowFullscreen={true}
                showPlayButtonOverlay
                playOverlayVariant="purple"
              />
            </div>
          )}

          <h2 className="text-cyan-400 uppercase text-xl mt-4 font-extrabold mb-4 drop-shadow-[0_0_15px_rgba(34,211,238,1)] text-center">
            Documentation Details
          </h2>
          {rejectReason && (
            <div className="text-red-500">
              <strong>Reject Reason:</strong> {rejectReason}
            </div>
          )}

          {/* Aadhar Card Upload */}
          <div className="flex flex-col lg:px-[300px] md:px-[300px] sm:px-[50px] xl:px-[300px]">
            <div className="space-y-4  mb-4">
              <p className="text-sm text-white">
                Upload Aadhar Card <span className="text-red-500">*</span>
              </p>

              <div className="flex gap-4">
                <div className="flex-1">
                  <input
                    type="file"
                    onChange={(e) =>
                      handleFileUpload("aadharFront", e.target.files[0])
                    }
                    className="hidden"
                    id="aadhar-front"
                    accept="image/*"
                  />
                  <label
                    htmlFor="aadhar-front"
                    className="w-full h-24 border-2 border-dashed border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-cyan-400"
                  >
                    {formData.aadharFront?.preview ? (
                      <img
                        src={formData.aadharFront.preview}
                        alt="Aadhar Front"
                        className="h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400">Front View</span>
                    )}
                  </label>
                </div>
                <div className="flex-1">
                  <input
                    type="file"
                    onChange={(e) =>
                      handleFileUpload("aadharBack", e.target.files[0])
                    }
                    className="hidden"
                    id="aadhar-back"
                    accept="image/*"
                  />
                  <label
                    htmlFor="aadhar-back"
                    className="w-full h-24 border-2 border-dashed border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-cyan-400"
                  >
                    {formData.aadharBack?.preview ? (
                      <img
                        src={formData.aadharBack.preview}
                        alt="Aadhar Back"
                        className="h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400">Back View</span>
                    )}
                  </label>
                </div>
              </div>
            </div>

            {/* PAN Card Upload */}
            <div className="space-y-4  mb-4">
              <p className="text-sm text-white">
                Upload PAN Card <span className="text-gray-400 text-xs"></span>
              </p>
              <div className="flex gap-4">
                <div className="flex-1">
                  <input
                    type="file"
                    onChange={(e) =>
                      handleFileUpload("panFront", e.target.files[0])
                    }
                    className="hidden"
                    id="pan-front"
                    accept="image/*"
                  />
                  <label
                    htmlFor="pan-front"
                    className="w-full h-24 border-2 border-dashed border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-cyan-400"
                  >
                    {formData.panFront?.preview ? (
                      <img
                        src={formData.panFront.preview}
                        alt="PAN Front"
                        className="h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400">Front View</span>
                    )}
                  </label>
                </div>
                {/* <div className="flex-1">
              <input
                type="file"
                onChange={(e) => handleFileUpload("panBack", e.target.files[0])}
                className="hidden"
                id="pan-back"
                accept="image/*"
              />
              <label
                htmlFor="pan-back"
                className="w-full h-24 border-2 border-dashed border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-cyan-400"
              >
                {formData.panBack?.preview ? (
                  <img
                    src={formData.panBack.preview}
                    alt="PAN Back"
                    className="h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-400">Back View</span>
                )}
              </label>
            </div> */}
              </div>
            </div>

            {/* Signature Pad */}
            <div className="space-y-4  mb-4">
              <p className="text-sm text-gray-400">
                Your Signature <span className="text-red-500">*</span>
              </p>
              <div className="flex gap-4">
                {/* Show previous signature if it exists */}
                {formData.signature?.preview && (
                  <div className="relative">
                    <img
                      src={
                        typeof formData.signature.preview === "string"
                          ? formData.signature.preview
                          : URL.createObjectURL(formData.signature.preview)
                      }
                      alt="Previous Signature"
                      className="w-full h-24 border border-gray-600 rounded-xl bg-white"
                    />
                    <button
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, signature: null }))
                      }
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                )}

                {/* Signature Canvas */}
                {!formData.signature?.preview && (
                  <div
                    ref={signatureCanvasContainerRef}
                    className="relative flex-1"
                  >
                    <SignatureCanvas
                      ref={signatureCanvasRef}
                      canvasProps={{
                        className:
                          "block w-full bg-white rounded-xl border border-gray-600",
                        style: {
                          touchAction: "none",
                          height: "96px",
                        },
                      }}
                      backgroundColor="white"
                      penColor="black"
                      velocityFilterWeight={0.7}
                      minWidth={2}
                      maxWidth={3}
                      onEnd={stopDrawing}
                    />
                    <button
                      onClick={clearSignature}
                      className="absolute top-2 right-2 text-sm text-gray-600 hover:text-cyan-400 z-10"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bank Details */}
            <div className="space-y-4  mb-4">
              <FilterSelect
                value={formData.bankName}
                placeholder="Select Bank"
                ariaLabel="Bank Name"
                className="w-full h-10 flex items-center justify-between bg-transparent rounded-xl px-4 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors bg-gradient-to-b from-white/20 to-white/5 border-t border-l border-r border-white/20 border-b-transparent shadow-lg cursor-pointer"
                options={banks.map((b) => ({ value: b.name, label: b.name }))}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, bankName: val }))
                }
              />
              <input
                type="text"
                name="accountHolder"
                placeholder="Account Holder Name *"
                value={formData.accountHolder}
                onChange={handleInputChange}
                className="w-full h-10 bg-transparent rounded-xl px-6 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors bg-gradient-to-b from-white/20 to-white/5 border-t border-l border-r border-white/20 border-b-transparent shadow-lg"
                required
              />
              <input
                type="text"
                name="accountNumber"
                placeholder="Account Number *"
                value={formData.accountNumber}
                onChange={handleInputChange}
                className="w-full h-10 bg-transparent rounded-xl px-6 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors bg-gradient-to-b from-white/20 to-white/5 border-t border-l border-r border-white/20 border-b-transparent shadow-lg"
                required
              />
              <input
                type="text"
                name="ifscCode"
                placeholder="IFSC Code *"
                value={formData.ifscCode}
                onChange={handleInputChange}
                className="w-full h-10 bg-transparent rounded-xl px-6 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors bg-gradient-to-b from-white/20 to-white/5 border-t border-l border-r border-white/20 border-b-transparent shadow-lg"
                required
              />
            </div>

            {/* Agreement Checkbox */}
            <div className="flex items-center gap-4 mt-6">
              <input
                type="checkbox"
                id="agreement"
                name="agreementAccepted"
                checked={
                  formData.agreementAccepted
                    ? parseString(formData.agreementAccepted)
                    : false
                }
                onChange={handleInputChange}
                className="w-4 h-4 rounded border-gray-600 text-cyan-400 focus:ring-cyan-400"
                required
              />
              <button onClick={() => navigate("/terms-and-conditions")} htmlFor="agreement" className="text-sm text-gray-400 hover:text-primary transition-colors duration-200 underline">
                I agree to all the Terms & Conditions{" "}
                <span className="text-red-500">*</span>
              </button>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              type="submit"
              className="w-full  my-4 bg-cyan-400 text-black rounded py-3 font-medium hover:bg-cyan-300 transition-colors duration-200"
            >
              Submit for Review →
            </button>
            {/* {showMembershipForm && (
              <>
                <MembershipForm />
                <button
                  onClick={() => {
                    toast.success("Documentation details updated successfully");
                    navigate("/auth/profile-status", { state: { ophid } });
                  }}
                  className="w-full my-4 bg-cyan-400 text-black rounded py-3 font-medium hover:bg-cyan-300 transition-colors duration-200"
                >
                  Submit
                </button>
              </>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentationDetailsForm;
