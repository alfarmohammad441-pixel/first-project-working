import axios from "axios";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  BookOpen,
  Users,
  Calendar,
  MapPin,
  CreditCard,
  GraduationCap,
} from "lucide-react";
import { useState, useEffect } from "react";
import "./studentpage.css";
import StudentSpecialization from "./studentspecalization";

export default function Dashbord() {

  const [activeexams, setactiveexams] = useState([]);
  const [activeExamsLoading, setActiveExamsLoading] = useState(true);
  const [activeExamsError, setActiveExamsError] = useState(false);
  const [statuspayment, setstatuspayment] = useState([]);
  const [statusPaymentLoading, setStatusPaymentLoading] = useState(true);
  const [statusPaymentError, setStatusPaymentError] = useState(false);
  const [totalStudent, setTotalStudent] = useState(null);
  const [totalSubject, setTotalSubject] = useState(null);
  const [totalpayment, setTotalpayment] = useState(null);
  const [totalcenter, setTotalcenter] = useState(null);
  const [totalspecialization, setTotalspecialization] = useState(null);
  const [Totalexams, setTotalexams] = useState(null);
  const [loading, setLoading] = useState(true);
  const backendURL6 = process.env.REACT_APP_API_backendURL6;
  const backendURL7 = process.env.REACT_APP_API_backendURL7;
  const backendURL8 = process.env.REACT_APP_API_backendURL8;
  const backendURL9 = process.env.REACT_APP_API_backendURL9;
  const backendURL10 = process.env.REACT_APP_API_backendURL10;
  const backendURL11 = process.env.REACT_APP_API_backendURL11;
  const backendURL12 = process.env.REACT_APP_API_backendURL12;
  const backendURL13 = process.env.REACT_APP_API_backendURL13;

  useEffect(() => {
    if (!backendURL12) {
      console.warn("Missing status payment API URL configuration");
      setStatusPaymentError(true);
      setStatusPaymentLoading(false);
      return;
    }

    axios
      .get(backendURL12, { timeout: 10000 })
      .then(({ data }) => {
        if (!Array.isArray(data)) {
          console.error("Status payment API returned an invalid response:", data);
          setStatusPaymentError(true);
          return;
        }
        setStatusPaymentError(false);
        setstatuspayment(data);
      })
      .catch((error) => {
        console.error("Status payment API error:", error);
        setStatusPaymentError(true);
      })
      .finally(() => setStatusPaymentLoading(false));
  }, [backendURL12]);


  useEffect(() => {
    if (!backendURL13) {
      console.warn("Missing active exams API URL configuration");
      setActiveExamsError(true);
      setActiveExamsLoading(false);
      return;
    }

    axios
      .get(backendURL13, { timeout: 10000 })
      .then(({ data }) => {
        if (!Array.isArray(data)) {
          console.error("Active exams API returned an invalid response:", data);
          setActiveExamsError(true);
          return;
        }
        setActiveExamsError(false);
        setactiveexams(data);
      })
      .catch((error) => {
        console.error("Active exams API error:", error);
        setActiveExamsError(true);
      })
      .finally(() => setActiveExamsLoading(false));
  }, [backendURL13]);

  useEffect(() => {
    Promise.allSettled(
      [
        backendURL6,
        backendURL7,
        backendURL8,
        backendURL9,
        backendURL10,
        backendURL11,
      ].map((url) =>
        url
          ? axios.get(url, { timeout: 10000 })
          : Promise.reject(new Error("Missing dashboard API URL configuration")),
      ),
    ).then(
      ([
        studentResult,
        subjectResult,
        paymentResult,
        examsResult,
        centerResult,
        specializationResult,
      ]) => {
        if (studentResult.status === "fulfilled") {
          setTotalStudent(studentResult.value.data);
        } else {
          console.error("Student count API error:", studentResult.reason);
        }

        if (subjectResult.status === "fulfilled") {
          setTotalSubject(subjectResult.value.data);
        } else {
          console.error("Subject count API error:", subjectResult.reason);
        }

        if (paymentResult.status === "fulfilled") {
          setTotalpayment(paymentResult.value.data);
        } else {
          console.error("Payment count API error:", paymentResult.reason);
        }

        if (examsResult.status === "fulfilled") {
          setTotalexams(examsResult.value.data);
        } else {
          console.error("exams count API error:", examsResult.reason);
        }

        if (centerResult.status === "fulfilled") {
          setTotalcenter(centerResult.value.data);
        } else {
          console.error("center count API error:", centerResult.reason);
        }

        if (specializationResult.status === "fulfilled") {
          setTotalspecialization(specializationResult.value.data);
        } else {
          console.error(
            "specialization count API error:",
            specializationResult.reason,
          );
        }
        setLoading(false);
      },
    );
  }, [
    backendURL6,
    backendURL7,
    backendURL8,
    backendURL9,
    backendURL10,
    backendURL11,
  ]);

  const studentCount =
    typeof totalStudent === "object" && totalStudent !== null
      ? (totalStudent.totalStudent ?? totalStudent.count ?? null)
      : totalStudent;

  const subjectCount =
    typeof totalSubject === "object" && totalSubject !== null
      ? (totalSubject.totalSubject ?? totalSubject.count ?? null)
      : totalSubject;

  const paymentCount =
    typeof totalpayment === "object" && totalpayment !== null
      ? (totalpayment.totalpayment ?? totalpayment.count ?? null)
      : totalpayment;

  const examsCount =
    typeof Totalexams === "object" && Totalexams !== null
      ? (Totalexams.totalexams ??
        Totalexams.Totalexams ??
        Totalexams.count ??
        null)
      : Totalexams;

  const centerCount =
    typeof totalcenter === "object" && totalcenter !== null
      ? (totalcenter.totalcenter ??
        totalcenter.Totalcenter ??
        totalcenter.Totalcenter ??
        totalcenter.count ??
        null)
      : totalcenter;

  const specializationCount =
    typeof totalspecialization === "object" && totalspecialization !== null
      ? (totalspecialization.totalspecialization ??
        totalspecialization.totalspecialization ??
        totalspecialization.totalspecialization ??
        totalspecialization.totalspecialization ??
        totalspecialization.count ??
        null)
      : totalspecialization;

  return (
    <div className="table">
      <h1>Dash bourd</h1>
      <h4>Welcom To Student Dashbourd</h4>
      <div className="table-dashbourd">
        <div className="total-subject">
          <BookOpen />
          <br />
          <label> عدد المواد</label>
          <br />
          <label>{loading ? "..." : subjectCount ?? "غير متاح"}</label>
          <br />
        </div>
        <br />
        <div className="total-student">
          <Users />
          <br />
          <label> عدد الطلاب</label>
          <br />
          <label>{loading ? "..." : studentCount ?? "غير متاح"}</label>
          <br />
        </div>
        <div className="total-payment">
          <CreditCard />
          <br />
          <label>اجمالي الدفعات</label>
          <br />
          <label>{loading ? "..." : paymentCount ?? "غير متاح"}</label>
          <br />
        </div>
        <div className="total-exams">
          <Calendar />
          <br />
          <label> الامتحانات القادمة</label>
          <br />
          <label>{loading ? "..." : examsCount ?? "غير متاح"}</label>
        </div>

        <div className="total-center">
          <MapPin />
          <br />
          <label> مراكز الامتحان</label>
          <br />
          <label>{loading ? "..." : centerCount ?? "غير متاح"}</label>
        </div>
        <div className="total-specalization">
          <GraduationCap />
          <br />
          <label> عدد الاختصاصات</label>
          <br />
          <label>{loading ? "..." : specializationCount ?? "غير متاح"}</label>
        </div>
      </div>
      <br />
     <div className="dashboard-tables1">
      <div className="dashboard-tables">
         <h3 className="dashboard-table-title">الامتحانات النشطة</h3>
         <StudentSpecialization />
      <TableContainer component={Paper} className="dashboard-table">
        <Table>
          <TableHead className="exams_table1">
            <TableRow>
              <TableCell align="center">ID</TableCell>
              <TableCell align="center">Exam date</TableCell>
              <TableCell align="center">Subject</TableCell>
              <TableCell align="center">Start time</TableCell>
              <TableCell align="center">End time</TableCell>
              <TableCell align="center">Exam name</TableCell>
            </TableRow>
          </TableHead>
         
          <TableBody>
            {activeexams.map((examstable) => (
                <TableRow key={examstable.ID}>
                  <TableCell align="center">{examstable.ID}</TableCell>
                  <TableCell align="center">{examstable.examdate}</TableCell>
                  <TableCell align="center">{examstable.subjectname}</TableCell>
                  <TableCell align="center">{examstable.starttime}</TableCell>
                  <TableCell align="center">{examstable.endtime}</TableCell>
                  <TableCell align="center">{examstable.examname}</TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>
      </TableContainer>
      
      </div>
      <div className="dashboard-tables">
     <h3 className="dashboard-table-title">الدفعات الغير المدفوعة</h3>
       <div >
       <TableContainer component={Paper} className="dashboard-table">
        <Table>
          <TableHead className="exams_table2">
            <TableRow>
              <TableCell align="center">ID</TableCell>
              <TableCell align="center">Student name</TableCell>
              <TableCell align="center">Subject name</TableCell>
              <TableCell align="center">Amount</TableCell>
              <TableCell align="center">Payment type</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {statuspayment.map((statuspayment) => (
                <TableRow key={statuspayment.ID}>
                  <TableCell align="center">{statuspayment.ID}</TableCell>
                  <TableCell align="center">{statuspayment.studentname}</TableCell>
                  <TableCell align="center">{statuspayment.subjectname}</TableCell>
                  <TableCell align="center">{statuspayment.amount}</TableCell>
                  <TableCell align="center">{statuspayment.type}</TableCell>
                </TableRow>
              ))
            }
          </TableBody>
        </Table>

       </TableContainer>
      </div>
   </div>
    </div>
    </div>
  );
}