import express from "express";
import { ensureAuthenticated, isAdmin } from "../middleware/checkAuth";
import { sessionStore } from "../app";

const router = express.Router();

type AdminSessionRow = {
  sessionId: string;
  userId: number | null;
};

router.get("/admin", isAdmin, (req, res) => {
  sessionStore.all((err, sessionsObj) => {
    if (err || !sessionsObj) {
      return res.render("admin", { user: req.user, sessions: [] });
    }

    const rows: AdminSessionRow[] = Object.entries(sessionsObj).map(
      ([sessionId, sess]: any) => {
        const userId = sess?.passport?.user ?? null; 
        return { sessionId, userId };
      }
    );

    res.render("admin", { user: req.user, sessions: rows });
  });
});

router.post("/admin/revoke/:sessionId", isAdmin, (req, res) => {
  const { sessionId } = req.params;

  sessionStore.destroy(sessionId, () => {
    res.redirect("/admin");
  });
});

router.get("/", (req, res) => {
  res.send("welcome");
});

router.get("/dashboard", ensureAuthenticated, (req, res) => {
  res.render("dashboard", { user: req.user });
});

export default router;
