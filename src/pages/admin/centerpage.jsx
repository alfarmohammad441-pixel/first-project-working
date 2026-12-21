import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import axios from 'axios'
import { Search } from 'lucide-react'
import{ useEffect, useState } from 'react'

export default function CenterPage() {
    const[examscenter,setexamscenter]=useState([]);
    const backendURl19=process.env.REACT_APP_API_backendURL19;
      useEffect(() => {
     if (!backendURl19) {
      console.warn("Missing student API URL configuration");
      return;
    }

    axios
      .get(backendURl19, { timeout: 10000 })
      .then(({ data }) => {
        setexamscenter(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, [backendURl19]);
  return (
    <>
     <div className="table">
        <h1>Exams Center</h1>
         <div className="search">
          <Search size={30} />
          <input
            type="text"
            placeholder="Search..."
            
          />
        </div>
        <TableContainer />
        <div className="student">
          <Table className="student-table">
            <TableHead className="student-head">
              <TableRow>
                <TableCell align="center"> center ID</TableCell>
                <TableCell align="center"> center Name</TableCell>
                <TableCell align="center"> center location </TableCell>
                <TableCell align="center"> center Code</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {examscenter.map((examscenter) => (
                <TableRow>
                  <TableCell align="center">{examscenter.ID}</TableCell>
                  <TableCell align="center">
                    {examscenter.name}
                  </TableCell>
                  <TableCell align="center">
                    {examscenter.location}
                  </TableCell>
                  <TableCell align="center">
                    {examscenter.code}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  )
}
