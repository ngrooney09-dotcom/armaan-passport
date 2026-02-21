import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import {
  getUserByEmailIdAndPassword,
  getUserById,
} from "../../controllers/userController";
import { PassportStrategy } from "../../interfaces/index";
import type { DatabaseUser } from "../../models/userModel";

const localStrategy = new LocalStrategy(
  {
    usernameField: "email",
    passwordField: "password",
  },
  (email: string, password: string, done) => {
    try {
      const user = getUserByEmailIdAndPassword(email, password);

      if (user) {
        return done(null, user);
      }

      return done(null, false, { message: "Password is incorrect" });
    } catch (err: any) {
      return done(null, false, { message: err?.message ?? "Login failed" });
    }
  }
);

passport.serializeUser((user, done) => {
  const u = user as DatabaseUser;
  done(null, u.id);
});

passport.deserializeUser((id, done) => {
  const userId = typeof id === "string" ? Number(id) : (id as number);
  const user = getUserById(userId);

  if (user) return done(null, user);
  return done(null, false);
});

const passportLocalStrategy: PassportStrategy = {
  name: "local",
  strategy: localStrategy,
};

export default passportLocalStrategy;
