import React from "react";

export default function AddStudent() {
  return (
    <div className="add-subject">
      <h1>add student</h1>
      <h3>fill the form to add student</h3>
      <div className="add-subject-container">
        <div className="add-subject-row">
          <label>Student Name</label>
          <br />
          <input aria-label="student name" placeholder="student name" />
        </div>

        <div className="add-subject-row">
          <label>Email</label>
          <br />
          <input aria-label="email" placeholder="email" />
        </div>

        <div className="add-subject-row">
          <label>gender</label>
          <br />
          <select aria-label="الجنس">
            <option>الجنس</option>
          </select>
        </div>

        <div className="add-subject-row">
          <label>specalization name</label>
          <br />
          <select aria-label="specalization">
            <option value="">اختر لاختصاص</option>
          </select>
        </div>

        <div className="add-subject-row">
          <label>Specalization code</label>
          <br />
          <input aria-label="specalization code" placeholder="specalization code" />
        </div>

        <div className="add-subject-row">
          <label>student birthday</label>
          <br />
          <input
            type="number"
            min="0"
            aria-label="birthday"
            placeholder="student birthday"
          />
        </div>
        <div className="add-subject-row">
          <label>year</label>
          <br />
          <input type="number" min="0" aria-label="year" placeholder="year" />
        </div>

        <div className="add-subject-actions">
          <button className="add-subject-button" type="button">
            add student
          </button>
        </div>
      </div>
    </div>
  );
}
