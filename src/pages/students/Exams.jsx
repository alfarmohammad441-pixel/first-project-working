import { useState, useEffect, useContext } from "react";
import "./App.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Pen, Search, Trash } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router";
import { Authcontext } from "../../context/Authcontext";

export default function Exams() {
  const navigate = useNavigate();
  const { role } = useContext(Authcontext);
  const [exam, setexam] = useState([]);
  const [searchexams, setSearchexams] = useState("");
  const backendURL4 = process.env.REACT_APP_API_backendURL4;
  useEffect(() => {
    axios
      .get(backendURL4)
      .then((response) => response.data)
      .then((data) => {
        setexam(data);
      })
      .catch(
        (error) => {
          console.error("Error:", error);
        },
        [backendURL4],
      );
  });

  const filteredExams = exam.filter((studentexams) =>
    String(studentexams.name ?? "")
      .toLowerCase()
      .includes(searchexams.toLowerCase()),
  );
  function handleaddexams() {
    navigate("/addexams");
  }
  return (
    <>
      <div className="table">
        <h1>Exams</h1>

        <TableContainer component={Paper}></TableContainer>
        <div className="search">
          <Search size={30} />
          <input
            type="text"
            placeholder="Search..."
            value={searchexams}
            onChange={(event) => setSearchexams(event.target.value)}
          />
        </div>

        {role === "admin" && (
          <button className="add-student-button" onClick={handleaddexams}>
            + Add Exams
          </button>
        )}
        <button className="studentbutton">filter</button>
        <div className="student">
          <Table>
            <TableHead className="student-head">
              <TableRow>
                <TableCell align="center">ID</TableCell>
                <TableCell align="center">Student Name</TableCell>
                <TableCell align="center">Subject Name</TableCell>
                <TableCell align="center"> Student Email</TableCell>
                <TableCell align="center">Subject Code</TableCell>
                <TableCell align="center">Exam Date</TableCell>
                <TableCell align="center">Start Time</TableCell>
                <TableCell align="center">End Time</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">{role==="admin"&&("Ation")}</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredExams.map((studentexams) => (
                <TableRow key={studentexams.ID}>
                  <TableCell align="center">{studentexams.ID}</TableCell>
                  <TableCell align="center">{studentexams.name}</TableCell>
                  <TableCell align="center">
                    {studentexams.subjectname}
                  </TableCell>
                  <TableCell align="center">{studentexams.email}</TableCell>
                  <TableCell align="center">{studentexams.code}</TableCell>
                  <TableCell align="center">{studentexams.Date}</TableCell>
                  <TableCell align="center">{studentexams.starttime}</TableCell>
                  <TableCell align="center">{studentexams.endtime}</TableCell>
                  <TableCell align="center">{studentexams.status}</TableCell>
                  <TableCell align="center">
                   {role==="admin"&&(<button className="action">
                      <Trash />
                    </button>)}{"  "}
                      {role==="admin"&&(<button className="action">
                      <Pen />
                    </button>)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
