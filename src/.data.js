import bcrypt from "bcryptjs";
const data = {
  users: [
    {
      name: "aped!",
      // email: "admin@example.com",
      password: bcrypt.hashSync("22laboj", 8),
      isAdmin: true,
    },
    {
      name: "fabc",
      // email: "user@example.com",
      password: bcrypt.hashSync("4800fabc", 8),
      isAdmin: false,
    },
  ],
};

export default data;
