import React, { useEffect, useRef } from "react";
import $ from "jquery";
import axios from "axios";
import "formBuilder";
import "jquery-ui-sortable";
import "formBuilder/dist/form-builder.min.css";

const FormBuilder = ({ form, onBack }) => {
  const fbRef = useRef();
  const builderRef = useRef(); // ✅ new ref to persist formBuilder instance

  useEffect(() => {
    const options = form?.schema
      ? { formData: form.schema }
      : { disableFields: ['autocomplete'] };

    builderRef.current = $(fbRef.current).formBuilder(options); // ✅ persist here
  }, []);

  const handleSave = async () => {
    const json = builderRef.current.actions.getData("json"); // ✅ now this works

    try {
      if (form) {
        await axios.put(`http://localhost:5000/api/forms/${form._id}`, {
          name: form.name,
          schema: json,
        });
        alert("Form updated!");
      } else {
        const name = prompt("Enter form name:");
        if (!name) return;
        await axios.post("http://localhost:5000/api/forms", {
          name,
          schema: json,
        });
        alert("Form created!");
      }

      onBack();
    } catch (err) {
      console.error(err);
      alert("Error saving form.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {form ? "✏️ Edit Form" : "➕ Create New Form"}
      </h2>

      <div ref={fbRef} className="form-builder mb-4" />

      <div className="flex gap-4">
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          💾 Save
        </button>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-gray-400 text-white rounded"
        >
          ← Back
        </button>
      </div>
    </div>
  );
};

export default FormBuilder;
