// src/pages/TeamMembers.jsx
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import useAxios from "../hooks/useAxios";

export default function TeamMembers() {
  const { user } = useContext(AuthContext);
  const [members, setMembers] = useState([]);
  const axios = useAxios();

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get(`/projects/team/${user._id}`); 
        setMembers(res.data); // Expect backend to return team members
      } catch (err) {
        console.error("Error fetching team members:", err);
      }
    };
    fetchMembers();
  }, [axios, user]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Team Members</h2>
      <div className="space-y-3">
        {members.length > 0 ? (
          members.map((m, idx) => (
            <div
              key={idx}
              className="p-4 bg-white shadow rounded flex justify-between items-center"
            >
              <span>{m.name} ({m.email})</span>
              <span className="text-sm text-gray-500">{m.role}</span>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No team members found.</p>
        )}
      </div>
    </div>
  );
}
