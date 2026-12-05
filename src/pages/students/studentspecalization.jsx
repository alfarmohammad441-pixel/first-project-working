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

const data = [
  { name: "Specialization 1", students: 12 },
  { name: "Specialization 2", students: 19 },
  { name: "Specialization 3", students: 8 },
  { name: "Specialization 4", students: 15 },
  { name: "Specialization 5", students: 10 },
];

export default function StudentSpecialization() {
  return (
    <section className="student-specalization">
      <h4 className="dashboard-table-title">Student Specialization</h4>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="students" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>

    </section>
  );
}