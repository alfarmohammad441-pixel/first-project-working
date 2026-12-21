import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Dashbord from "./pages/students/dashbord";
import Studentpage from "./pages/students/studentpage";
import Subjectpage from "./pages/students/subjectpage";
import Exams from "./pages/students/Exams";
import Paymentpage from "./pages/students/paymentpage";
import Dashbordadmin from "./pages/admin/Dashbordadmin.jsx";
import Layout from "./components/layout";
import AddSubject from "./pages/students/addsubject.jsx";
import AddPayment from "./pages/students/addpayment.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import Enrollments from "./pages/admin/enrollments.jsx";
import AddStudent from "./pages/admin/addstudent.jsx";
import AddExams from "./pages/admin/addexams.jsx";
import SpecalizationPage from "./pages/admin/specalizationpage.jsx";
import AddSpecalization from "./pages/admin/addspecalization.jsx";
import CenterPage from "./pages/admin/centerpage.jsx";

function App() {
  return (
    <Routes>
      <Route index element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route path="dashboardadmin" element={<ProtectedRoute roles={["admin"]}><Dashbordadmin /></ProtectedRoute>} />
        <Route path="addexams" element={<ProtectedRoute roles={["admin"]}><AddExams/></ProtectedRoute>} />
        <Route path="addspecalization" element={<ProtectedRoute roles={["admin"]}><AddSpecalization/></ProtectedRoute>} />
        <Route path="specalization" element={<ProtectedRoute roles={["admin"]}><SpecalizationPage/></ProtectedRoute>} />
        <Route path="center" element={<ProtectedRoute roles={["admin","student"]}><CenterPage/></ProtectedRoute>} />
        <Route path="addstudent"element={<ProtectedRoute roles={["admin"]}><AddStudent/></ProtectedRoute>}/>
        <Route path="enrollments" element={<ProtectedRoute roles={["admin"]}><Enrollments /></ProtectedRoute>} />
        <Route path="dashboard" element={<ProtectedRoute roles={["student"]}><Dashbord /></ProtectedRoute>} />
        <Route path="addsubject" element={<ProtectedRoute roles={["student"]}><AddSubject /></ProtectedRoute>} />
        <Route path="addpayment" element={<ProtectedRoute roles={["student"]}><AddPayment /></ProtectedRoute>} />
        <Route path="students" element={<ProtectedRoute roles={["student","admin"]}><Studentpage /></ProtectedRoute>} />
        <Route path="subjects" element={<ProtectedRoute roles={["student"]}><Subjectpage /></ProtectedRoute>} />
        <Route path="exams" element={<ProtectedRoute roles={["student","admin"]}><Exams /></ProtectedRoute>} />
        <Route path="payments" element={<ProtectedRoute roles={["student"]}><Paymentpage /></ProtectedRoute>} />
      </Route>
    </Routes>
  );
}

export default App;
