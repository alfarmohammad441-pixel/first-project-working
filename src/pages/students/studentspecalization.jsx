import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "./studentpage.css";
import { useState, useEffect } from "react";

export default function StudentSpecialization() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const backendURL14 = process.env.REACT_APP_API_backendURL14;

  useEffect(() => {
    if (!backendURL14) {
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(backendURL14);

        if (!response.ok) {
          throw new Error(`خطأ من الخادم: ${response.status}`);
        }


        const result = await response.json();
        setData(result);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      }
    };

    fetchData();
  }, [backendURL14]);

  return (
    <section className="student-specalization">
      <h4 className="dashboard-table-title">Student Specialization</h4>
      {
    (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="specalname" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="students" fill="#817bd3" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}