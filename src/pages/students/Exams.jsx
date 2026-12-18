import { useState, useEffect } from "react";
import "./studentpage.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Search } from "lucide-react";
import axios from "axios";

export default function Exams() {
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
      .catch((error) => {
        console.error("Error:", error);
      });
  });
  

  const filteredExams = exam.filter((studentexams) =>
  String(studentexams.name ?? "")
    .toLowerCase()
    .includes(searchexams.toLowerCase())    
  );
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
        <button className="studentbutton">filter</button>
        <div className="student">
          <Table>
            <TableHead className="student-head">
              <TableRow>
                <TableCell align="right">ID</TableCell>
                <TableCell align="right">name</TableCell>
                <TableCell align="right">subjectname</TableCell>
                <TableCell align="right">email</TableCell>
                <TableCell align="right">code</TableCell>
                <TableCell align="right">Date</TableCell>
                <TableCell align="right">starttime</TableCell>
                <TableCell align="right">endtime</TableCell>
                <TableCell align="right">status</TableCell>
              </TableRow>
            </TableHead>
             
            <TableBody>
              {filteredExams.map((studentexams) => (
                <TableRow key={studentexams.ID}>
                  <TableCell align="right">{studentexams.ID}</TableCell>
                  <TableCell align="right">{studentexams.name}</TableCell>
                  <TableCell align="right">{studentexams.subjectname}</TableCell>
                  <TableCell align="right">{studentexams.email}</TableCell>
                  <TableCell align="right">{studentexams.code}</TableCell>
                  <TableCell align="right">{studentexams.Date}</TableCell>
                  <TableCell align="right">{studentexams.starttime}</TableCell>
                  <TableCell align="right">{studentexams.endtime}</TableCell>
                  <TableCell align="right">{studentexams.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
