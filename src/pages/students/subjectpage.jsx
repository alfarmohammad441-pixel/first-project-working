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

export default function Subject() {
  const [searchsubject, setSearchsubject] = useState("");
  const [subject, setsubject] = useState([]);
  const backendURL = process.env.REACT_APP_API_backendURL;
  useEffect(() => {
    axios
      .get(backendURL)
      .then((response) => response.data)
      .then((data) => {
        setsubject(data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  });
const filteredSubjects = subject.filter((studentsubject) =>
  String(studentsubject.name ?? "")
    .toLowerCase()
    .includes(searchsubject.toLowerCase())
);

  return (
    <>
      <div className="table">
        <h1>Subject</h1>

        <TableContainer component={Paper}></TableContainer>
        <div className="search">
          <Search size={30} />
          <input
            type="text"
            placeholder="Search..."
            value={searchsubject}
            onChange={(event) => setSearchsubject(event.target.value)}
          />
        </div>
        <button className="studentbutton">filter</button>
        <div className="student">
          <Table className="student-table">
            <TableHead className="student-head">
              <TableRow>
                <TableCell align="center">subject ID</TableCell>
                <TableCell align="center">subject name</TableCell>
                <TableCell align="center">subject credithours</TableCell>
                <TableCell align="center">subject code</TableCell>
                <TableCell align="center">Semester</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredSubjects.map((subjecttable) => (
                <TableRow key={subjecttable.ID}>
                  <TableCell align="center">{subjecttable.ID}</TableCell>
                  <TableCell align="center">{subjecttable.name}</TableCell>
                  <TableCell align="center">{subjecttable.credithours}</TableCell>
                  <TableCell align="center">{subjecttable.code}</TableCell>
                  <TableCell align="center">{subjecttable.Semester}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
