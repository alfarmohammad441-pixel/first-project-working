import React from "react";

export default function AddExams() {
  return (
    <div className="add-subject">
      <h1>add Exam</h1>
      <h3>fill the form to add Exam</h3>
      <div className="add-subject-container">
        <div className="add-subject-row">
          <label>Subject Name</label>
          <br />
          <select aria-label="subject name" placeholder="subject name">
            <option>اختار المادة</option>
          </select>
        </div>

        <div className="add-subject-row">
          <label>وقت بدء الامتحان</label>
          <br />
          <input
            aria-label="start time"
            placeholder="start exam"
            type="number"
            min='0'
          />
        </div>
        <div className="add-subject-row">
          <label>وقت انتهاء الامتحان</label>
          <br />
          <input
            aria-label="end time"
            placeholder="end exam"
            type="number"
            min='0'
          />
        </div>

        <div className="add-subject-row">
          <label>المركز الامتحاني</label>
          <br />
          <select aria-label="المركز الامتحاني">
            <option>اختار مركز الامتحان</option>
          </select>
        </div>


        <div className="add-subject-row">
          <label>تاريخ الامتحان</label>
          <br />
          <input
            aria-label="exam date"
            placeholder="exam date"
          />
        </div>

        <div className="add-subject-row">
          <label>status</label>
          <br />
          <input
            aria-label="status"
            placeholder="exam status"
          />
        </div>
      

        <div className="add-subject-actions">
          <button className="add-subject-button" type="button">
            add exam
          </button>
        </div>
      </div>
    </div>
  );
}
