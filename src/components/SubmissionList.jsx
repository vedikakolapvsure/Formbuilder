
import React, { useEffect, useState } from "react";
import axios from "axios";

const SubmissionList = ({ form, onBack }) => {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/submissions/form/${form._id}`);
      setSubmissions(res.data);
    } catch (err) {
      console.error("Error fetching submissions:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">📊 Submissions for: {form.name}</h2>

      <div className="overflow-auto bg-white rounded shadow">
        <table className="min-w-full text-sm text-left border">
          <thead className="bg-gray-100 uppercase text-gray-600">
            <tr>
              <th className="p-3">#</th>
              {submissions[0] &&
                Object.keys(submissions[0].data).map((field, index) => (
                  <th key={index} className="p-3">{field}</th>
                ))}
            </tr>
          </thead>
          <tbody>
            {submissions.map((sub, index) => (
              <tr key={sub._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{index + 1}</td>
                {Object.keys(sub.data).map((key, idx) => (
                  <td key={idx} className="p-3">{sub.data[key]}</td>
                ))}
              </tr>
            ))}
            {submissions.length === 0 && (
              <tr>
                <td colSpan="100%" className="p-4 text-center text-gray-500">
                  No submissions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button onClick={onBack} className="mt-6 px-4 py-2 bg-gray-500 text-white rounded">
        ← Back
      </button>
    </div>
  );
};

export default SubmissionList;
