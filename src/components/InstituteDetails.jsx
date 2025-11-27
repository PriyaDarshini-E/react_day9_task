import ErrorText from "./ErrorText";

const InstituteDetails = ({ form, handleChange, errors }) => {
  return (
    <div className="space-y-4">

      <input
        type="text"
        name="instituteName"
        placeholder="Institute Name"
        value={form.instituteName}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg shadow"
      />
      <ErrorText error={errors.instituteName} />

      <select
        name="branch"
        value={form.branch}
        onChange={handleChange}
        className="w-full border p-3 rounded-lg shadow"
      >
        <option value="">Select Branch</option>
        <option value="Computer Science">Computer Science</option>
        <option value="Electronics">Electronics</option>
        <option value="Mechanical">Mechanical</option>
        <option value="Civil">Civil</option>
      </select>
      <ErrorText error={errors.branch} />

    </div>
  );
};

export default InstituteDetails;
