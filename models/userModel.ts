export type DatabaseUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
};

const database: DatabaseUser[] = [
  {
    id: 0,
    name: "Admin User",
    email: "admin@gmail.com",
    password: "admin123",
    role: "admin",
  },
  {
    id: 1,
    name: "Jimmy Smith",
    email: "jimmy123@gmail.com",
    password: "jimmy123!",
    role: "user",
  },
  {
    id: 2,
    name: "Johnny Doe",
    email: "johnny123@gmail.com",
    password: "johnny123!",
    role: "user",
  },
  {
    id: 3,
    name: "Jonathan Chen",
    email: "jonathan123@gmail.com",
    password: "jonathan123!",
    role: "user",
  },
];

const userModel = {
  findOne: (email: string): DatabaseUser => {
    const user = database.find((u) => u.email === email);
    if (!user) throw new Error(`Couldn't find user with email: ${email}`);
    return user;
  },

  findById: (id: number): DatabaseUser => {
    const user = database.find((u) => u.id === id);
    if (!user) throw new Error(`Couldn't find user with id: ${id}`);
    return user;
  },
};

export { database, userModel };
