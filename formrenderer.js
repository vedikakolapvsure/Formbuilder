import React, { useEffect, useRef, useState } from "react";
import $ from "jquery";
import "formBuilder/dist/form-render.min.js";

const FormRenderer = () => {
  const formRef = useRef();
  const [formValues, setFormValues] = useState({});

  useEffect(() => {
    const formData = localStorage.getItem("saved-form");
    if (formData) {
      $(formRef.current).formRender({ formData });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const inputs = formRef.current.querySelectorAll("input, select, textarea");
    const values = {};
    inputs.forEach((input) => {
      if (input.name) {
        values[input.name] = input.value;
      }
    });
    console.log("Submitted:", values);
    localStorage.setItem("form-response", JSON.stringify(values));
    alert("Form submitted!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>📝 Fill Form</h2>
      <div ref={formRef} />
      <button type="submit">✅ Submit</button>
    </form>
  );
};

export default FormRenderer;
