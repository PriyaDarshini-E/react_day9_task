import ErrorText from "./ErrorText";

const ReviewerInfo = ({ form, handleChange, errors }) => {
  return (
    <div className="space-y-4">

      <h3 className="fancy-title">Your Information</h3>

      <input
        type="text"
        name="reviewerName"
        placeholder="Your Name"
        value={form.reviewerName}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg shadow"
      />
      <ErrorText error={errors.reviewerName} />

      <input
        type="email"
        name="reviewerEmail"
        placeholder="Your Email"
        value={form.reviewerEmail}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg shadow"
      />
      <ErrorText error={errors.reviewerEmail} />

    </div>
  );
};

export default ReviewerInfo;
