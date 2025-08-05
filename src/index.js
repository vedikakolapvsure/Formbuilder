import $ from "jquery";
import React, { Component, createRef } from "react";
import ReactDOM from "react-dom";
import "./index.css";

window.jQuery = $;
window.$ = $;

require("jquery-ui-sortable");
require("formBuilder");
require("formBuilder/dist/form-render.min.js"); // Needed for rendering

class App extends Component {
  state = {
    view: "builder" // or "renderer"
  };

  switchToRenderer = () => this.setState({ view: "renderer" });
  switchToBuilder = () => this.setState({ view: "builder" });

  render() {
    return (
      <div className="p-4">
        <button onClick={this.switchToBuilder} className="mr-2">🛠️ Build Form</button>
        <button onClick={this.switchToRenderer}>📝 Fill Form</button>
        <hr className="my-4" />
        {this.state.view === "builder" ? <FormBuilder /> : <FormRenderer />}
      </div>
    );
  }
}

class FormBuilder extends Component {
  fb = createRef();

  componentDidMount() {
    this.formBuilder = $(this.fb.current).formBuilder();
  }

  handleSave = () => {
    const json = this.formBuilder.actions.getData("json");
    console.log("Form JSON:", json);
    localStorage.setItem("form-schema", json);
    alert("Form schema saved to localStorage!");
  };

  render() {
    return (
      <div className="bg-white p-4 rounded-md shadow-md">
        <h2 className="text-xl mb-4">🛠️ Form Builder</h2>
        <div id="fb-editor" ref={this.fb} />
        <button
          onClick={this.handleSave}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
        >
          💾 Save Form
        </button>
      </div>
    );
  }
}

class FormRenderer extends Component {
  formRef = createRef();

  componentDidMount() {
    const savedForm = localStorage.getItem("form-schema");
    if (savedForm) {
      $(this.formRef.current).formRender({ formData: savedForm });
    } else {
      alert("No saved form found. Please build and save one first.");
    }
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const inputs = this.formRef.current.querySelectorAll("input, select, textarea");
    const values = {};
    inputs.forEach((input) => {
      if (input.name) values[input.name] = input.value;
    });
    console.log("Submitted:", values);
    localStorage.setItem("form-response", JSON.stringify(values));
    alert("Form submitted and saved!");
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2 className="text-xl mb-4">📝 Fill Form</h2>
        <div ref={this.formRef} />
        <button type="submit" className="mt-4 px-4 py-2 bg-green-600 text-white rounded">
          ✅ Submit
        </button>
      </form>
    );
  }
}

ReactDOM.render(<App />, document.getElementById("root"));
