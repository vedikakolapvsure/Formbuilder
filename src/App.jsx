import React, { useState } from "react";
import Dashboard from "./Dashboard";
import FormBuilder from "./FormBuilder";
import FormRenderer from "./FormRenderer";
import SubmissionList from "./SubmissionList";

const App = () => {
  const [view, setView] = useState("dashboard");
  const [selectedForm, setSelectedForm] = useState(null);

  const goTo = (screen, form = null) => {
    setSelectedForm(form);
    setView(screen);
  };

  return (
    <>
      {view === "dashboard" && (
        <Dashboard
          onEdit={(form) => goTo("edit", form)}
          onFill={(form) => goTo("fill", form)}
          onViewSubmissions={(form) => goTo("submissions", form)}
        />
      )}
      {view === "edit" && (
        <FormBuilder form={selectedForm} onBack={() => goTo("dashboard")} />
      )}
      {view === "fill" && (
        <FormRenderer form={selectedForm} onBack={() => goTo("dashboard")} />
      )}
      {view === "submissions" && (
        <SubmissionList form={selectedForm} onBack={() => goTo("dashboard")} />
      )}
    </>
  );
};

export default App;
