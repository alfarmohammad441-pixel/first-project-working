import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { Search } from "lucide-react";
import React from "react";

export default function Enrollments() {
  return (
    <>
      <div className="table">
        <h1>enrollments</h1>
        <button className="add-student-button">+Add student</button>
        <TableContainer>
          <div className="student">
            <Table className="student-table">
              <TableHead>
                <TableRow>
                  <TableCell>name</TableCell>
                  <TableCell>email</TableCell>
                  <TableCell>specalization</TableCell>
                  <TableCell>code</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {(studentenrollment) => (
                  <TableRow>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </TableContainer>
      </div>
    </>
  );
}
