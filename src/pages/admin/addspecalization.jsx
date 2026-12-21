import React from 'react'

export default function AddSpecalization() {
  return (
      <div className="add-subject">
      <h1>add specalization</h1>
      <h3>fill the form to add specalization</h3>
      <div className="add-subject-container">
     

        <div className="add-subject-row">
          <label>specalization name</label>
          <br />
          <input
            aria-label="name"
            placeholder="اسم الاختصاص"
          />
        </div>
        <div className="add-subject-row">
          <label>specalization code</label>
          <br />
          <input
            aria-label="code"
            placeholder="رمز الاختصاص"
          />
        </div>



        <div className="add-subject-row">
          <label>stude year</label>
          <br />
          <input
            aria-label="year"
            placeholder="سنوات الدراسة"
          />
        </div>

        <div className="add-subject-actions">
          <button className="add-subject-button" type="button">
            add specalization
          </button>
        </div>
      </div>
    </div>
  )
}
