const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors({origin: "*"}))

app.use((req, res, next) => {
    console.log(`[INFO] ${req.url}`);
    next();
})

app.get("/", (req, res) => res.send("Server is Running"));

app.post("/submit-form", (req, res) => {
    const { fname, email, passwd, phone, gender, course, address, cricket, gaming, cooking, jogging, work_out, book_reading } = req.body;
    console.log({ fname, email, passwd, phone, gender, course, address, cricket, gaming, cooking, jogging, work_out, book_reading });

    return res.json({ message: "The value has been received"  });
});

app.listen(3000, () => console.log("http://localhost:3000"));