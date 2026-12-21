import { useState, useEffect, useContext } from "react";
import "./App.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Authcontext } from "../../context/Authcontext";

export default function Student() {
  const navigate = useNavigate();
  const {role}=useContext(Authcontext);
  const [student, setstudent] = useState([]);
  const [search, setSearch] = useState("");
  const backendURL2 = process.env.REACT_APP_API_backendURL2;

  useEffect(() => {
    if (!backendURL2) {
      console.warn("Missing student API URL configuration");
      return;
    }

    axios
      .get(backendURL2, { timeout: 10000 })
      .then(({ data }) => {
        setstudent(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [backendURL2]);

  function handleAdd() {
    navigate("/addsubject");
  }

  const filteredStudents = student.filter((studenttable) =>
    String(studenttable.name ?? "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="table">
        <h1>Student</h1>
        {role==="student"&&(<button className="add-student-button" onClick={handleAdd}>
          +Add subject
        </button>
        )}
        <TableContainer component={Paper}></TableContainer>
        <div className="search">
          <Search size={30} />
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <button className="studentbutton">filter</button>
        <div className="student">
          <Table className="student-table">
            <TableHead className="student-head">
              <TableRow>
                <TableCell align="center">ID</TableCell>
                <TableCell align="center"> student name</TableCell>
                <TableCell align="center">student email</TableCell>
                <TableCell align="center"> student birthday</TableCell>
                <TableCell align="center">gender</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredStudents.map((studenttable) => (
                <TableRow key={studenttable.ID}>
                  <TableCell align="center">{studenttable.ID}</TableCell>
                  <TableCell align="center">{studenttable.name}</TableCell>
                  <TableCell align="center">{studenttable.email}</TableCell>
                  <TableCell align="center">{studenttable.birthday}</TableCell>
                  <TableCell align="center">{studenttable.gender}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
