import "./studentpage.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function Paymentpage() {
  const navigate=useNavigate();
  const [searchpayment, setSearchpayment] = useState("");
  const [payment, setpayment] = useState([]);
  const backendURL3 = process.env.REACT_APP_API_backendURL3;
  useEffect(() => {
    axios
      .get(backendURL3)
      .then((response) => {
        setpayment(response.data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  });
  function handleaddpayment(){
    navigate("/addpayment")
  }
    const filteredPayments = payment.filter((studentpayment) =>
      String(studentpayment.name ?? "").toLowerCase().includes(searchpayment.toLowerCase()),
  );

  return (
    <>
      <div className="table">
        <h1>payment</h1>
        <button className="add-student-button" onClick={handleaddpayment}> +Add payment</button>
        <TableContainer component={Paper}></TableContainer>
        <div className="search">
          <Search size={30} />
          <input
            type="text"
            placeholder="Search..."
            value={searchpayment}
            onChange={(event) => setSearchpayment(event.target.value)}
          />
        </div>
        <button className="studentbutton">update</button>
        <div className="student">
          <Table className="student-table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell align="right">name</TableCell>
                <TableCell align="right">totalpaid</TableCell>
                <TableCell align="right">type</TableCell>
                <TableCell align="right">Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredPayments.map((studentpayment) => (
                <TableRow key={studentpayment.ID}>
                  <TableCell >
                    {studentpayment.ID}
                  </TableCell>
                  <TableCell align="right">{studentpayment.name}</TableCell>
                  <TableCell align="right">
                    {studentpayment.totalpaid}
                  </TableCell>
                  <TableCell align="right">{studentpayment.type}</TableCell>
                  <TableCell align="right">{studentpayment.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
}
