import React from "react";
import "../App.css";

const ReviewList = () => {
  const reviews = JSON.parse(localStorage.getItem("instituteReviews")) || [];

  return (
    <div className="min-h-screen p-10 form-bg">

      <h1 className="text-4xl font-bold text-center text-white mb-10">
        ⭐ Student Reviews ⭐
      </h1>

      {reviews.length === 0 && (
        <p className="text-center text-white text-lg">No reviews found.</p>
      )}

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

        {reviews.map((r, i) => (
          <div key={i} className="review-card">

            <h2 className="text-2xl font-bold text-blue-900">{r.instituteName}</h2>
            <p className="text-blue-700 font-semibold">{r.branch}</p>

            <div className="mt-4 text-gray-900 space-y-1">
              <p>📘 <strong>Syllabus Upgrade:</strong> {r.syllabusUpgrade}</p>
              <p>🎧 <strong>Technical Classes:</strong> {r.technicalClass}</p>
              <p>🛠 <strong>Practical Process:</strong> {r.practicalProcess}</p>
              <p>🏫 <strong>Infrastructure:</strong> {r.infrastructure}</p>
              <p>⭐ <strong>Overall Review:</strong> {r.overallReview}</p>
            </div>

            <hr className="my-3 border-gray-300" />

            <p className="text-sm font-semibold">
              👤 {r.reviewerName}
            </p>
            <p className="text-sm">{r.reviewerEmail}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ReviewList;
