import React from 'react'

export default function AddStudent() {
  return (
  <div className="add-subject">
      <h1>add subject</h1>
      <h3>fill the form to add subject</h3>
      <div className="add-subject-container">
        <div className="add-subject-row">
          <label>Subject Name</label>
          <br />
          <input
            aria-label="Subject name"
            placeholder="subject name"
          />
        </div>

        <div className="add-subject-row">
          <label>Subject Code</label>
          <br />
          <input
            aria-label="Subject code"
            placeholder="subject code"
          />
        </div>

        <div className="add-subject-row">
          <label>Coord Name</label>
          <br />
          <select
            aria-label="Coord name"
          >
            <option value="">اختر المنسق</option>
          </select>
        </div>

        <div className="add-subject-row">
          <label>Specialization Name</label>
          <br />
          <select
            aria-label="Specialization name"
          >
            <option>اختر التخصص</option>
           
              <option>
              </option>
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
          />
        </div>


        <div className="add-subject-actions">
          <button
            className="add-subject-button"
            type="button">
              add student
          </button>
        </div>
      </div>
    </div>
  )
}
