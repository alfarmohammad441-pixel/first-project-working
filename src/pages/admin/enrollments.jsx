import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import axios from "axios";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
export default function Enrollments() {
  const [studentenrollments, setstudentenrollments] = useState([]);
  const backendURL17 = process.env.REACT_APP_API_backendURL17;
  const navigate = useNavigate();
  useEffect(() => {
    if (!backendURL17) {
      console.warn("Missing student API URL configuration");
      return;
    }

    axios
      .get(backendURL17, { timeout: 10000 })
      .then(({ data }) => {
        setstudentenrollments(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [backendURL17]);

  function handleaddstudent() {
    navigate("/addstudent");
  }
  return (
    <>
      <div className="table">
        <h1>Enrollments</h1>
            <div className="search">
          <Search size={30} />
          <input
            type="text"
            placeholder="Search..."
            
          />
        </div>
        <button className="add-student-button" onClick={handleaddstudent}>
          +Add student
        </button>
        <TableContainer />
        <div className="student">
          <Table className="student-table">
            <TableHead className="student-head">
              <TableRow>
                <TableCell align="center"> enrollment name</TableCell>
                <TableCell align="center"> enrollment email</TableCell>
                <TableCell align="center"> enrollment specalization</TableCell>
                <TableCell align="center"> specalization code</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {studentenrollments.map((studentenrollments) => (
                <TableRow>
                  <TableCell align="center">{studentenrollments.name}</TableCell>
                  <TableCell align="center">
                    {studentenrollments.email}
                  </TableCell>
                  <TableCell align="center">
                    {studentenrollments.specalization}
                  </TableCell>
                  <TableCell align="center">
                    {studentenrollments.code}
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
