import React, { Component, createRef } from "react";
import $ from "jquery";
import "formBuilder";
import "jquery-ui-sortable";
import "formBuilder/dist/form-builder.min.css";

class FormBuilder extends Component {
  fb = createRef();

  componentDidMount() {
    this.formBuilder = $(this.fb.current).formBuilder();
  }

  handleSave = () => {
    const json = this.formBuilder.actions.getData("json");
    localStorage.setItem("saved-form", json);
    alert("Form saved!");
  };

  render() {
    return (
      <div className="p-4">
        <h2>🛠️ Build Form</h2>
        <div ref={this.fb} />
        <button onClick={this.handleSave}>💾 Save Form</button>
      </div>
    );
  }
}

export default FormBuilder;
