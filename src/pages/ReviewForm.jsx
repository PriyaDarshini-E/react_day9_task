import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import InstituteImage from "../components/InstituteImage";
import InstituteDetails from "../components/InstituteDetails";
import ReviewSection from "../components/ReviewSection";
import ReviewerInfo from "../components/ReviewerInfo";

import "../App.css";

const ReviewForm = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    instituteName: "",
    branch: "",
    syllabusUpgrade: "",
    technicalClass: "",
    practicalProcess: "",
    infrastructure: "",
    overallReview: "",
    reviewerName: "",
    reviewerEmail: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.instituteName) err.instituteName = "Institute name required";
    if (!form.branch) err.branch = "Select a branch";
    if (!form.syllabusUpgrade) err.syllabusUpgrade = "Required";
    if (!form.technicalClass) err.technicalClass = "Required";
    if (!form.practicalProcess) err.practicalProcess = "Required";
    if (!form.overallReview) err.overallReview = "Review required";
    if (!form.reviewerName) err.reviewerName = "Your name required";
    if (!form.reviewerEmail) err.reviewerEmail = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.reviewerEmail))
      err.reviewerEmail = "Enter valid email";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = JSON.parse(localStorage.getItem("instituteReviews")) || [];
    data.push(form);
    localStorage.setItem("instituteReviews", JSON.stringify(data));

    navigate("/reviews");
  };

  return (
    <div className="min-h-screen p-10 form-bg flex justify-center items-center">

      <div className="bg-white/70 shadow-xl rounded-xl p-8 max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-6">

        <InstituteImage />

        <form onSubmit={handleSubmit} className="space-y-6">

          <h1 className="fancy-title">Institute Review Form</h1>

          <InstituteDetails form={form} handleChange={handleChange} errors={errors} />

          <ReviewSection form={form} handleChange={handleChange} errors={errors} />

          <ReviewerInfo form={form} handleChange={handleChange} errors={errors} />

          <button className="glow-btn w-full">Submit Review</button>

        </form>

      </div>
    </div>
  );
};

export default ReviewForm;
