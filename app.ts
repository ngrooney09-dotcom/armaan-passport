import "dotenv/config";
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import expressLayouts from "express-ejs-layouts";
import session from "express-session";
import path from "path";
import flash from "connect-flash";

import passportMiddleware from "./middleware/passportMiddleware";
import authRoute from "./routes/authRoute";
import indexRoute from "./routes/indexRoute";

const port = process.env.PORT || 8000;
const app = express();

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

app.use(express.json());
app.use(expressLayouts);
app.use(express.urlencoded({ extended: true }));

export const sessionStore = new session.MemoryStore();

app.use(
  session({
    store: sessionStore,
    secret: "secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

passportMiddleware(app);

app.use(flash());

app.use((req, res, next) => {
  res.locals.error = req.flash("error")[0];
  next();
});

app.use("/", indexRoute);
app.use("/auth", authRoute);

app.listen(port, () => {
  console.log(`🚀 Server has started on port ${port}`);
});
