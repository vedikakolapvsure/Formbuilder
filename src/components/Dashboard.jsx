import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = ({ onEdit, onFill, onViewSubmissions }) => {
  const [forms, setForms] = useState([]);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    const res = await axios.get("http://localhost:5000/api/forms");
    setForms(res.data);
  };

  const deleteForm = async (id) => {
    if (!window.confirm("Are you sure you want to delete this form?")) return;
    await axios.delete(`http://localhost:5000/api/forms/${id}`);
    fetchForms();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">📋 Dashboard</h2>

      <div className="bg-white rounded-md shadow overflow-hidden">
        <table className="w-full text-left border">
          <thead className="bg-gray-100 text-sm uppercase text-gray-600">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Last Entry</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {forms.map((form) => (
              <tr key={form._id} className="border-t hover:bg-gray-50">
                <td className="p-3 font-medium">{form.name}</td>
                <td className="p-3 text-sm text-gray-700">
                  {/* For now, just show placeholder, real data in next step */}
                  John · 13 May · Headache
                </td>
                <td className="p-3 flex gap-2">
                  <button onClick={() => onFill(form)} className="text-sm bg-green-500 text-white px-2 py-1 rounded">📝 Fill</button>
                  <button onClick={() => onEdit(form)} className="text-sm bg-blue-500 text-white px-2 py-1 rounded">✏️ Edit</button>
                  <button onClick={() => deleteForm(form._id)} className="text-sm bg-red-500 text-white px-2 py-1 rounded">🗑️ Delete</button>
                  <button onClick={() => onViewSubmissions(form)} className="text-sm bg-gray-500 text-white px-2 py-1 rounded">📊 Data</button>
                </td>
              </tr>
            ))}
            {forms.length === 0 && (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  No forms created yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
