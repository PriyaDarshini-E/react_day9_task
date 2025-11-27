import ErrorText from "./ErrorText";

const ReviewSection = ({ form, handleChange, errors }) => {
  return (
    <div className="space-y-4">

      <div className="grid grid-cols-2 gap-4">
        <select
          name="syllabusUpgrade"
          value={form.syllabusUpgrade}
          onChange={handleChange}
          className="border p-3 rounded-lg shadow"
        >
          <option value="">Syllabus Upgrade?</option>
          <option>Yes</option>
          <option>No</option>
        </select>
        <ErrorText error={errors.syllabusUpgrade} />

        <select
          name="technicalClass"
          value={form.technicalClass}
          onChange={handleChange}
          className="border p-3 rounded-lg shadow"
        >
          <option value="">Recent Technical Classes?</option>
          <option>Yes</option>
          <option>No</option>
        </select>
        <ErrorText error={errors.technicalClass} />

        <select
          name="practicalProcess"
          value={form.practicalProcess}
          onChange={handleChange}
          className="border p-3 rounded-lg shadow"
        >
          <option value="">Practical Process Good?</option>
          <option>Yes</option>
          <option>No</option>
        </select>
        <ErrorText error={errors.practicalProcess} />
      </div>

      <textarea
        name="infrastructure"
        placeholder="Infrastructure Review"
        value={form.infrastructure}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg shadow h-24"
      />

      <textarea
        name="overallReview"
        placeholder="Overall Review"
        value={form.overallReview}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg shadow h-28"
      />
      <ErrorText error={errors.overallReview} />

    </div>
  );
};

export default ReviewSection;
