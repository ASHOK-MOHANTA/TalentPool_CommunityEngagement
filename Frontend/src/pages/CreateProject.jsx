// src/pages/CreateProject.jsx
import { useState, useEffect } from "react";
import useAxios from "../hooks/useAxios";
import { useNavigate } from "react-router-dom";

export default function CreateProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [maxCollaborators, setMaxCollaborators] = useState(5);
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Active");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const axios = useAxios();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title || !description || !requiredSkills || !deadline) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("/projects", {
        title, // ✅ backend expects `title`
        description,
        requiredSkills: requiredSkills.split(",").map((s) => s.trim()),
        maxCollaborators,
        deadline,
        status,
      });

      // Notify dashboard
      window.dispatchEvent(new CustomEvent("projectsUpdated", { detail: res.data }));

      setLoading(false);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Create project error:", err);
      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
      } else {
        setError(err.response?.data?.message || "Failed to create project");
      }
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white dark:bg-gray-800 dark:text-white shadow-md rounded-xl p-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-600 dark:bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-700 dark:hover:bg-gray-600"
      >
        ⬅ Back
      </button>

      <h2 className="text-2xl font-bold mb-6">Create New Project</h2>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Project Title</label>
          <input
            type="text"
            className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Description</label>
          <textarea
            className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Required Skills (comma separated)</label>
          <input
            type="text"
            className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={requiredSkills}
            onChange={(e) => setRequiredSkills(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Max Collaborators</label>
          <input
            type="number"
            min="1"
            className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={maxCollaborators}
            onChange={(e) => setMaxCollaborators(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Deadline</label>
          <input
            type="date"
            className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Status</label>
          <select
            className="w-full border rounded p-2 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Project"}
        </button>
      </form>
    </div>
  );
}
