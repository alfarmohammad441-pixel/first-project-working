import express from "express";
import cors from "cors";
import odbc from "odbc";
const app = express();
app.use(cors());
app.use(express.json());

const ACCESS_DB =
  process.env.ACCESS_DB || "C:/Users/User/Desktop/system desgin.accdb";
const connectionString = `Driver={Microsoft Access Driver (*.mdb, *.accdb)};DBQ=${ACCESS_DB};`;

function sqlString(value) {
  return `'${value.replace(/'/g, "''")}'`;
}

async function query(sql, params = []) {
  const connection = await odbc.connect(connectionString);
  try {
    return await connection.query(sql, params);
  } finally {
    await connection.close();
  }
}

app.get("/usertable", async (_, res) => {
  try {
    const users = await query("SELECT username,password FROM usertable");
    res.json(users);
  } catch (e) {
    if (e.code === "HY000") {
      res.status(500).json({ error: "Database connection error" });
    }
    res.status(500).json({ error: e.message });
  }
});

app.get("/studenttable", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM studenttable"));
  } catch (e) {
    if (e.code === "HY000") {
      res.status(500).json({ error: "Database connection error" });
    }
    res.status(500).json({ error: e.message });
  }
});

app.get("/subjecttable", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM subjecttable"));
  } catch (e) {
    if (e.code === "HY000") {
      res.status(500).json({ error: "Database connection error" });
    }
    res.status(500).json({ error: e.message });
  }
});

app.post("/subjecttable", async (req, res) => {
  const { name, code, credithours, coordId, specializationId } = req.body ?? {};
  const hours = Number(credithours);
  const coordinatorId = Number(coordId);
  const specId = Number(specializationId);

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof code !== "string" ||
    !code.trim() ||
    !Number.isFinite(hours) ||
    hours <= 0 ||
    !Number.isInteger(coordinatorId) ||
    coordinatorId <= 0 ||
    !Number.isInteger(specId) ||
    specId <= 0
  ) {
    return res.status(400).json({ error: "Invalid subject details" });
  }

  let connection;
  let transactionStarted = false;
  try {
    connection = await odbc.connect(connectionString);
    await connection.beginTransaction();
    transactionStarted = true;

    await connection.query(
      `INSERT INTO subjecttable ([name], [code], credithours) VALUES (${sqlString(
        name.trim(),
      )}, ${sqlString(code.trim())}, ${hours})`,
    );
    const insertedRows = await connection.query("SELECT @@IDENTITY AS ID");
    const subjectId = Number(insertedRows[0]?.ID);
    if (!Number.isInteger(subjectId) || subjectId <= 0) {
      throw new Error("Could not retrieve the new subject ID");
    }

    await connection.query(
      `INSERT INTO subjectcoordspecal (subid, coorid, speid) VALUES (${subjectId}, ${coordinatorId}, ${specId})`,
    );
    await connection.commit();
    transactionStarted = false;

    return res.status(201).json({
      ID: subjectId,
      name: name.trim(),
      code: code.trim(),
      credithours: hours,
    });
  } catch (e) {
    if (transactionStarted) {
      try {
        await connection.rollback();
      } catch (rollbackError) {
        console.error("Error rolling back subject creation:", rollbackError);
      }
    }
    console.error("Error creating subject:", e);
    return res.status(500).json({ error: e.message });
  } finally {
    if (connection) {
      await connection.close();
    }
  }
});

app.post("/paymenttable", async (req, res) => {
  const { type, studentId, amount, totalpaid, subjectId, status } = req.body ?? {};
  const paymentAmount = Number(amount);
  const paidAmount = Number(totalpaid);
  const stuid = Number(studentId);
  const subid = Number(subjectId);

  if (
    typeof type !== "string" ||
    !type.trim() ||
    typeof status !== "string" ||
    !status.trim() ||
    !Number.isFinite(paymentAmount) ||
    paymentAmount <= 0 ||
    totalpaid === undefined ||
    totalpaid === null ||
    !Number.isFinite(paidAmount) ||
    paidAmount < 0 ||
    !Number.isInteger(stuid) ||
    stuid <= 0 ||
    !Number.isInteger(subid) ||
    subid <= 0
  ) {
    return res.status(400).json({ error: "Invalid payment details" });
  }

  let connection;
  try {
    connection = await odbc.connect(connectionString);
    await connection.query(
      `INSERT INTO paymenttable ([type], stuid, amount, subid, status, totalpaid) VALUES (${sqlString(
        type.trim(),
      )}, ${stuid}, ${paymentAmount}, ${subid}, ${sqlString(status.trim())}, ${paidAmount})`,
    );
    const insertedRows = await connection.query("SELECT @@IDENTITY AS ID");
    const paymentId = Number(insertedRows[0]?.ID);
    if (!Number.isInteger(paymentId) || paymentId <= 0) {
      throw new Error("Could not retrieve the new payment ID");
    }

    return res.status(201).json({
      ID: paymentId,
      type: type.trim(),
      studentId: stuid,
      amount: paymentAmount,
      subjectId: subid,
      status: status.trim(),
      totalpaid: paidAmount,
    });
  } catch (e) {
    console.error("Error creating payment:", e);
    return res.status(500).json({ error: e.message });
  } finally {
    if (connection) {
      await connection.close();
    }
  }
});

app.get("/enrollmentstable", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM enrollmentstable"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/studentexams", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM studentexams"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/studentpayment", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM studentpayment"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/specializationtable", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM specializationtable"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/coordtable", async (_, res) => {
  try {
    res.json(await query("SELECT ID, name FROM coordtable"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/examcenter", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM examcenter"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalstudent", async (_, res) => {
  try {
    const rows = await query(
      "SELECT COUNT(studenttable.ID) AS totalStudent FROM studenttable",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ totalStudent: Number(result?.totalStudent ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalsubject", async (_, res) => {
  try {
    const rows = await query(
      "SELECT Count(subjecttable.ID) AS totalSubject FROM subjecttable",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ totalSubject: Number(result?.totalSubject ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalpayment", async (_, res) => {
  try {
    const rows = await query(
      "SELECT Count(Paymenttable.ID) AS totalpayment FROM Paymenttable",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ totalpayment: Number(result?.totalpayment ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalexams", async (_, res) => {
  try {
    const rows = await query(
      "SELECT Count(examstable.ID) AS totalexams FROM examstable",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ totalexams: Number(result?.totalexams ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalcenter", async (_, res) => {
  try {
    const rows = await query(
      "SELECT Count(examscenter.ID) AS totalcenter FROM examscenter",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ totalcenter: Number(result?.totalcenter ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalspecialization", async (_, res) => {
  try {
    const rows = await query(
      "SELECT Count(specializationtable.ID) AS totalspecialization FROM specializationtable",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ totalspecialization: Number(result?.totalspecialization ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/totalcoordintator", async (_, res) => {
  try {
    const rows = await query(
      "SELECT Count(examcoordintator.ID) AS Totalcoordintator FROM examcoordintator",
    );
    const result = Array.isArray(rows) ? rows[0] : rows;
    res.json({ Totalcoordintator: Number(result?.Totalcoordintator ?? 0) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/examstable", async (_, res) => {
  try {
    const exams = await query(
      "SELECT DISTINCT examstable.ID, examstable.[date] AS examdate, examstable.starttime, examstable.endtime, examscenter.name AS examname, subjecttable.name AS subjectname, examstable.status FROM ((examstable INNER JOIN subjecttable ON examstable.subid = subjecttable.ID) INNER JOIN studentexamscenter ON studentexamscenter.exaid = examstable.ID) INNER JOIN examscenter ON examscenter.ID = studentexamscenter.cenid",
    );
    res.json(
      exams
        .filter((exam) => exam.status === "نشط")
        .map(({ status, ...exam }) => exam),
    );
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/statuspayment", async (_, res) => {
  try {
    const statuspayment = await query(
      "SELECT paymenttable.ID, studenttable.name AS studentname, subjecttable.name AS subjectname, paymenttable.type, paymenttable.amount, paymenttable.status FROM subjecttable INNER JOIN (studenttable INNER JOIN paymenttable ON studenttable.ID = paymenttable.stuid) ON subjecttable.ID = paymenttable.subid"
    );
    res.json(
      statuspayment
        .filter(
          (payment) =>
            String(payment.status ?? "").trim() === "غير مدفوعة",
        )
        .map(({ status, ...statuspayment }) => statuspayment),
    );
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/studentspecalization", async (_, res) => {
  try {
    const studentSpecialization = await query(
      "SELECT specializationtable.code, Count(studenttable.ID) AS students FROM specializationtable LEFT JOIN studenttable ON specializationtable.ID = studenttable.speid GROUP BY specializationtable.code, specializationtable.ID ORDER BY specializationtable.code"
    );
    res.json(studentSpecialization);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
app.get("/coordsubjectspecal", async (_, res) => {
  try {
    const coordsubjectspecial = await query(
      "SELECT subjecttable.name AS subjectname, coordtable.name AS coordname, subjecttable.credithours, subjecttable.code, specializationtable.name AS specalname FROM specializationtable INNER JOIN (subjecttable INNER JOIN (coordtable INNER JOIN subjectcoordspecal ON coordtable.ID = subjectcoordspecal.coorid) ON subjecttable.ID = subjectcoordspecal.subid) ON specializationtable.ID = subjectcoordspecal.speid"
    );
    res.json(coordsubjectspecial);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
app.get("/subjectpayment", async (_, res) => {
  try {
    const subjectpayment = await query(
      "SELECT paymenttable.type, studenttable.name AS studentname, paymenttable.amount, subjecttable.name AS subjectname, paymenttable.status, subjecttable.ID, paymenttable.totalpaid FROM subjecttable INNER JOIN (studenttable INNER JOIN paymenttable ON studenttable.ID = paymenttable.stuid) ON subjecttable.ID = paymenttable.subid"
    );
    res.json(subjectpayment);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/studentenrollments", async (_, res) => {
  try {
    res.json(await query("SELECT studenttable.name, specializationtable.name AS specalization, studenttable.email, specializationtable.code FROM specializationtable INNER JOIN studenttable ON specializationtable.ID = studenttable.speid"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/specalization", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM specializationtable"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/examscenter", async (_, res) => {
  try {
    res.json(await query("SELECT * FROM examscenter"));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3200;

app.listen(PORT, () => {
  console.log(`SVU API running on http://localhost:${PORT}`);
});
