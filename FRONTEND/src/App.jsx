import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ id: "", name: "", subject: "", mark: "" });
  const [message, setMessage] = useState("");

  // Toast message handler
  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 2500);
  };

  // Fetch data
  async function GetData() {
    try {
      const res = await axios.get(`${API}/students`);
      setStudents(res.data || []);
    } catch (err) {
      showMessage(" Failed to fetch students");
    }
  }

  // Add or update
  async function HandleSubmit(e) {
    e.preventDefault();
    const { id, name, subject, mark } = form;
    if (!name || !subject || !mark) return showMessage("⚠️ Fill all fields");

    try {
      if (id) {
        await axios.put(`${API}/update_students/${id}`, { name, subject, mark });
        showMessage(" Student updated");
      } else {
        await axios.post(`${API}/add_students`, { name, subject, mark });
        showMessage(" Student added");
      }
      setForm({ id: "", name: "", subject: "", mark: "" });
      await GetData();
    } catch (err) {
      showMessage(" Action failed");
    }
  }

  // Delete
  async function DeleteStudent(id) {
    if (!window.confirm("Delete this student?")) return;
    try {
      await axios.delete(`${API}/delete_students/${id}`);
      showMessage(" Student deleted");
      await GetData();
    } catch {
      showMessage(" Delete failed");
    }
  }

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-indigo-200 flex flex-col items-center p-8">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          🎓 Student Management System
        </h2>

        {/* Toast Message */}
        {message && (
          <div className="bg-green-100 border border-green-400 text-green-800 px-4 py-2 mb-4 text-center rounded-lg animate-fade-in">
            {message}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={HandleSubmit}
          className="flex flex-wrap gap-4 justify-center mb-8"
        >
          <input
            type="text"
            placeholder="Student Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="p-2 border rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="p-2 border rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="number"
            placeholder="Mark"
            value={form.mark}
            onChange={(e) => setForm({ ...form, mark: e.target.value })}
            className="p-2 border rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className={`px-4 py-2 rounded-lg text-white transition ${
              form.id
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {form.id ? "Update" : "Add"}
          </button>
          <button
            type="button"
            onClick={() => setForm({ id: "", name: "", subject: "", mark: "" })}
            className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
          >
            Clear
          </button>
        </form>

        {/* Student List */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Mark</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No Students Found
                  </td>
                </tr>
              ) : (
                students.map((s) => (
                  <tr
                    key={s.id}
                    className={`border-b hover:bg-indigo-50 transition ${
                      form.id === s.id ? "bg-indigo-100" : ""
                    }`}
                  >
                    <td className="p-3">{s.id}</td>
                    <td className="p-3">{s.name}</td>
                    <td className="p-3">{s.subject}</td>
                    <td className="p-3">{s.mark}</td>
                    <td className="p-3 flex gap-2 justify-center">
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
                        onClick={() => setForm(s)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                        onClick={() => DeleteStudent(s.id)}
                      >
                         Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
