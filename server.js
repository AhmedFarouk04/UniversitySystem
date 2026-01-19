const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const path = require("path");
const session = require("express-session");
const passport = require("passport");

dotenv.config({ path: "config.env" });
const ApiError = require("./utils/apiError");
const globalError = require("./middlewares/errorMiddleware");

const dbConnection = require("./config/database");

const User = require("./routes/userRouter");
const Lecture = require("./routes/lectureRouter");
const Section = require("./routes/sectionRoute");
const Student = require("./routes/studentRoute");
const Course = require("./routes/courseRoute ");
const Pdf = require("./routes/PdfRouter");
const Auth = require("./routes/authRoute");
const signwithgoogle = require("./routes/googleauth");

//Connect With db
dbConnection();

//express app
const app = express();

//Midlwares
app.use(express.json());
app.use(express.static(path.join(__dirname, "uploads")));

app.use(session({ secret: "cats", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

if (process.env.NODE_ENV == "development") {
  app.use(morgan("dev"));
  console.log(`mode : ${process.env.NODE_ENV}`);
}

//Routes
app.use("/api/v1/Users", User);
app.use("/api/v1/Lectures", Lecture);
app.use("/api/v1/Sections", Section);
app.use("/api/v1/Students", Student);
app.use("/api/v1/Pdfs", Pdf);
app.use("/api/v1/Courses", Course);
app.use("/api/v1/auth", Auth);
app.use("/api/v1/signwithgoogle", signwithgoogle);

app.all("*", (req, res, next) => {
  next(new ApiError(`Cant Find This Route ${req.originalUrl}`, 400));
});

//Golbal Error Handling Midlware for Express
app.use(globalError);

const PORT = process.env.PORT || 8000;
const server = app.listen(PORT, () => {
  console.log(`App Running on port ${PORT} `);
});

//Handling Error(Rejection) OutSide Express
//Event =>List =>Callback(err)
process.on("unhandledRejection", (err) => {
  console.log(`UnhandledRejection Error ${err.name} | ${err.message}`);
  server.close(() => {
    console.log("Shutting down.....");
    process.exit(1);
  });
});
