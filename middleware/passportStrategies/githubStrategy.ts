import { Strategy as GitHubStrategy, Profile } from "passport-github2";
import type { VerifyCallback } from "passport-oauth2";
import { PassportStrategy } from "../../interfaces";
import { database } from "../../models/userModel";
import type { DatabaseUser } from "../../models/userModel";

const githubStrategy = new GitHubStrategy(
  {
    clientID: process.env.GITHUB_CLIENT_ID as string,
    clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    callbackURL: process.env.GITHUB_CALLBACK_URL as string,
  },
  (
    accessToken: string,
    refreshToken: string,
    profile: Profile,
    done: VerifyCallback
  ) => {
    const emailFromGithub = profile.emails?.[0]?.value;
    const fallbackEmail = `${profile.username}@github.com`;
    const email = emailFromGithub ?? fallbackEmail;

    let user = database.find((u) => u.email === email);

    if (!user) {
      const newUser: DatabaseUser = {
        id: database.length + 1,
        name: profile.displayName || profile.username || "GitHub User",
        email,
        password: "github",
        role: "user",
      };

      database.push(newUser);
      user = newUser;
    }

    return done(null, user);
  }
);

const passportGitHubStrategy: PassportStrategy = {
  name: "github",
  strategy: githubStrategy,
};

export default passportGitHubStrategy;
