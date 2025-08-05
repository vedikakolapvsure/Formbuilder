import React, { useEffect, useRef } from "react";
import axios from "axios";
import $ from "jquery";
import "formBuilder/dist/form-render.min.js";
import "formBuilder/dist/form-render.min.css";

const FormRenderer = ({ form, onBack }) => {
  const renderRef = useRef();

  useEffect(() => {
    if (form?.schema) {
      $(renderRef.current).formRender({ formData: form.schema });
    }
  }, [form]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const inputs = renderRef.current.querySelectorAll("input, select, textarea");
    const data = {};
    inputs.forEach((input) => {
      if (input.name) data[input.name] = input.value;
    });

    try {
      await axios.post("http://localhost:5000/api/submissions", {
        formId: form._id,
        data,
      });
      alert("Form submitted!");
      onBack();
    } catch (err) {
      console.error(err);
      alert("Submission failed.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">📝 Fill: {form.name}</h2>

      <form onSubmit={handleSubmit}>
        <div ref={renderRef} />
        <div className="flex gap-4 mt-4">
          <button
            type="submit"
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            ✅ Submit
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 bg-gray-500 text-white rounded"
          >
            ← Back
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormRenderer;
