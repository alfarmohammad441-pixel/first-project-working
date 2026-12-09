import axios from "axios";
import "./studentpage.css";
import { useEffect, useState } from "react";

export default function AddSubject() {
  const [subjectName, setSubjectName] = useState("");
  const [subjectCode, setSubjectCode] = useState("");
  const [coordId, setCoordId] = useState("");
  const [specalId, setSpecalId] = useState("");
  const [subjectcredithours, setSubjectcredithours] = useState("");
  const [coordinators, setCoordinators] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [loadingOptions, setLoadingOptions] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const subjectApiUrl = process.env.REACT_APP_API_backendURL;
  const apiBaseUrl = subjectApiUrl?.replace(/\/subjecttable\/?$/, "");

  useEffect(() => {
    let active = true;

    const loadOptions = async () => {
      if (!apiBaseUrl) {
        setError("عنوان الواجهة الخلفية غير مُعدّ");
        setLoadingOptions(false);
        return;
      }

      try {
        const [coordinatorResponse, specializationResponse] =
          await Promise.all([
            axios.get(`${apiBaseUrl}/coordtable`),
            axios.get(`${apiBaseUrl}/specializationtable`),
          ]);
        if (
          !Array.isArray(coordinatorResponse.data) ||
          !Array.isArray(specializationResponse.data)
        ) {
          throw new Error("استجابة قوائم المنسقين أو التخصصات غير صالحة");
        }

        if (active) {
          setCoordinators(coordinatorResponse.data);
          setSpecializations(specializationResponse.data);
          setCoordId(String(coordinatorResponse.data[0]?.ID ?? ""));
          setSpecalId(
            String(specializationResponse.data[0]?.ID ?? ""),
          );
        }
      } catch (requestError) {
        console.error("Error loading subject options:", requestError);
        if (active) {
          setError("تعذر تحميل بيانات المنسقين والتخصصات");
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

  const handleAddSubject = async () => {
    const creditHours = Number(subjectcredithours);
    if (
      !subjectName.trim() ||
      !subjectCode.trim() ||
      !Number.isFinite(creditHours) ||
      creditHours <= 0 ||
      !coordId ||
      !specalId
    ) {
      setError("يرجى تعبئة جميع الحقول المطلوبة");
      setSuccess("");
      return;
    }

    if (!subjectApiUrl) {
      setError("عنوان الواجهة الخلفية غير مُعدّ");
      setSuccess("");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(subjectApiUrl, {
        name: subjectName.trim(),
        code: subjectCode.trim(),
        credithours: creditHours,
        coordId: Number(coordId),
        specializationId: Number(specalId),
      });
      setSuccess("تمت إضافة المادة بنجاح!");
      setSubjectName("");
      setSubjectCode("");
      setSubjectcredithours("");
    } catch (requestError) {
      console.error("Error adding subject:", requestError);
      setError(
        requestError.response?.data?.error ||
          "حدث خطأ أثناء الحفظ في قاعدة البيانات",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-subject">
      <h1 className="add-subject-title">add subject</h1>
      <h3 className="add-subject-subtitle">fill the form to add subject</h3>
      <div className="add-subject-container">
        <div className="add-subject-row">
          <label>Subject Name</label>
          <br />
          <input
            aria-label="Subject name"
            placeholder="subject name"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
          />
        </div>

        <div className="add-subject-row">
          <label>Subject Code</label>
          <br />
          <input
            aria-label="Subject code"
            placeholder="subject code"
            value={subjectCode}
            onChange={(e) => setSubjectCode(e.target.value)}
          />
        </div>

        <div className="add-subject-row">
          <label>Coord Name</label>
          <br />
          <select
            aria-label="Coord name"
            value={coordId}
            onChange={(e) => setCoordId(e.target.value)}
          >
            <option value="">اختر المنسق</option>
            {coordinators.map((coordinator) => (
              <option key={coordinator.ID} value={coordinator.ID}>
                {coordinator.name}
              </option>
            ))}
          </select>
        </div>

        <div className="add-subject-row">
          <label>Specialization Name</label>
          <br />
          <select
            aria-label="Specialization name"
            value={specalId}
            onChange={(e) => setSpecalId(e.target.value)}
            disabled={loadingOptions || specializations.length === 0}
          >
            <option>اختر التخصص</option>
            {specializations.map((specialization) => (
              <option key={specialization.ID} value={specialization.ID}>
                {specialization.name}
              </option>
            ))}
          </select>
        </div>

        <div className="add-subject-row">
          <label>Subject credit hours</label>
          <br />
          <input
            type="number"
            min="0"
            aria-label="Credit hours"
            placeholder="subject credithours"
            value={subjectcredithours}
            onChange={(e) => setSubjectcredithours(e.target.value)}
          />
        </div>

        {error && <p role="alert">{error}</p>}
        {success && <p role="status">{success}</p>}

        <div className="add-subject-actions">
          <button
            className="add-subject-button"
            type="button"
            onClick={handleAddSubject}
            disabled={loadingOptions || submitting}
          >
            {submitting ? "Adding..." : "Add Subject"}
          </button>
        </div>
      </div>
    </div>
  );
}
