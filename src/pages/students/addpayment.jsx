import axios from "axios";
import "./App.css";
import { useEffect, useState } from "react";

export default function AddPayment() {
  const [paymenttype, setpaymenttype] = useState("");
  const [name, setname] = useState("");
  const [amount, setamount] = useState("");
  const [subjectpayment, setsubjectpayment] = useState([]);
  const [subjectname, setsubjectname] = useState("");
  const [status, setstatus] = useState("");
  const [students, setStudents] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [totalpaid, settotalpaid] = useState("");
  const [success, setSuccess] = useState("");
  const paymentsApiUrl = process.env.REACT_APP_API_backendURL3;
  const apiBaseUrl = paymentsApiUrl?.replace(/\/studentpayment\/?$/, "");

  useEffect(() => {
    let active = true;

    const loadOptions = async () => {
      if (!apiBaseUrl) {
        setError("عنوان الواجهة الخلفية غير مُعدّ");
        setLoadingOptions(false);
        return;
      }

      try {
        const [studentResponse, subjectResponse] = await Promise.all([
          axios.get(`${apiBaseUrl}/studenttable`),
          axios.get(`${apiBaseUrl}/subjecttable`),
        ]);
        if (
          !Array.isArray(studentResponse.data) ||
          !Array.isArray(subjectResponse.data)
        ) {
          throw new Error("استجابة الطلاب أو المواد غير صالحة");
        }

        if (active) {
          setStudents(studentResponse.data);
          setsubjectpayment(subjectResponse.data);
          setname(String(studentResponse.data[0]?.ID ?? ""));
          setsubjectname(String(subjectResponse.data[0]?.ID ?? ""));
        }
      } catch (requestError) {
        console.error("Error loading payment options:", requestError);
        if (active) {
          setError("تعذر تحميل بيانات الطلاب والمواد");
        }
      } finally {
        if (active) {
          setLoadingOptions(false);
        }
      }
    };

    loadOptions();
    return () => {
      active = false;
    };
  }, [apiBaseUrl]);

  const handleAddpayment = async () => {
    const paymentAmount = Number(amount);
    const paidAmount = Number(totalpaid);
    if (
      !paymenttype.trim() ||
      !name ||
      !subjectname ||
      !Number.isFinite(paymentAmount) ||
      paymentAmount <= 0 ||
      totalpaid.trim() === "" ||
      !Number.isFinite(paidAmount) ||
      paidAmount < 0 ||
      !status.trim()
    ) {
      setError("يرجى تعبئة جميع الحقول المطلوبة");
      setSuccess("");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(`${apiBaseUrl}/paymenttable`, {
        type: paymenttype.trim(),
        studentId: Number(name),
        amount: paymentAmount,
        totalpaid: paidAmount,
        subjectId: Number(subjectname),
        status: status.trim(),
      });
      setSuccess("تمت إضافة الدفعة بنجاح!");
      setpaymenttype("");
      setamount("");
      settotalpaid("");
      setstatus("");
    } catch (requestError) {
      console.error("Error adding payment:", requestError);
      setError(
        requestError.response?.data?.error ||
          "حدث خطأ أثناء حفظ الدفعة في قاعدة البيانات",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-subject">
      <h1 className="add-subject-title">add payment</h1>
      <h3 className="add-subject-subtitle">fill the form to add payment</h3>
      <div className="add-subject-container">
        <div className="add-subject-row">
          <label>Payment type</label>
          <br />
          <input
            aria-label="Payment type"
            placeholder="payment type"
            value={paymenttype}
            onChange={(e) => setpaymenttype(e.target.value)}
          />
        </div>
        <div className="add-subject-row">
          <label>Student name</label>
          <br />
          <select
            aria-label="Student name"
            value={name}
            onChange={(e) => setname(e.target.value)}
            disabled={loadingOptions || students.length === 0}
          >
            <option value="">اختر الطالب</option>
            {students.map((student) => (
              <option key={student.ID} value={student.ID}>
                {student.name}
              </option>
            ))}
          </select>
        </div>

        <div className="add-subject-row">
          <label>Amount</label>
          <br />
          <input
            aria-label="Payment amount"
            placeholder="Amount"
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setamount(e.target.value)}
          />
        </div>
        <div className="add-subject-row">
          <label>Status</label>
          <br />
          <input
            aria-label="Payment status"
            placeholder="status"
            type="text"
            value={status}
            onChange={(e) => setstatus(e.target.value)}
          />
        </div>
        <div className="add-subject-row">
          <label>subject name</label>
          <br />
          <select
            aria-label="Subject"
            value={subjectname}
            onChange={(e) => setsubjectname(e.target.value)}
            disabled={loadingOptions || subjectpayment.length === 0}
          >
            <option value="">اختر المادة</option>
            {subjectpayment.map((subject) => (
              <option key={subject.ID} value={subject.ID}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>
        <div className="add-subject-row">
          <label>Total Paid</label>
          <br />
          <input
            type="number"
            aria-label="Payment totalpaid"
            placeholder="totalpaid"
            min="0"
            value={totalpaid}
            onChange={(e) => settotalpaid(e.target.value)}
          />
        </div>

        {error && <p role="alert">{error}</p>}
        {success && <p role="status">{success}</p>}

        <div className="add-subject-actions">
          <button
            className="add-subject-button"
            type="button"
            onClick={handleAddpayment}
            disabled={loadingOptions || submitting}
          >
            {submitting ? "جارٍ الحفظ..." : "+Add payment"}
          </button>
        </div>
      </div>
    </div>
  );
}
