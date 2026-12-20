import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import axios from 'axios'
import { useState,useEffect } from 'react'

export default function SpecalizationPage() {
    const[specalization,setspecalization]=useState([])
    const backendURL18 =process.env.REACT_APP_API_backendURL18;
      useEffect(() => {
    if (!backendURL18) {
      console.warn("Missing student API URL configuration");
      return;
    }

    axios
      .get(backendURL18, { timeout: 10000 })
      .then(({ data }) => {
        setspecalization(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [backendURL18]);
  return (
    <>
     <div className="table">
        <h1>specialization </h1>
        <TableContainer />
        <button className="add-student-button">+ Add specialization</button>
        <div className="student">
          <Table className="student-table">
            <TableHead id="student-head">
              <TableRow>
                <TableCell align="center">specialization ID  </TableCell>
                <TableCell align="center">specialization name </TableCell>
                <TableCell align="center">specialization code </TableCell>
                <TableCell align="center">specialization year </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {specalization.map((specalizationtable) => (
                <TableRow>
                  <TableCell align="center">{specalizationtable.ID}</TableCell>
                  <TableCell align="center">{specalizationtable.name}</TableCell>
                  <TableCell align="center">{specalizationtable.code}</TableCell>
                  <TableCell align="center">{specalizationtable.year}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  )
}
