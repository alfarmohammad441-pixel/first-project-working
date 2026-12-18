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
                <TableCell>ID</TableCell>
                <TableCell>name</TableCell>
                <TableCell>credithours</TableCell>
                <TableCell>code</TableCell>
                <TableCell>Semester</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredSubjects.map((subjecttable) => (
                <TableRow key={subjecttable.ID}>
                  <TableCell>{subjecttable.ID}</TableCell>
                  <TableCell>{subjecttable.name}</TableCell>
                  <TableCell>
                    {subjecttable.credithours}
                  </TableCell>
                  <TableCell>{subjecttable.code}</TableCell>
                  <TableCell>{subjecttable.Semester}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
