// Define Resolvers (functions to handle queries)

import { User } from "./types";

let users:User[] = [
    { id: "1", name: "John Doe", email: "john@gmail.com"
    },
    { id: "2", name: "Jane Smith", email: "jane@gmail.com"
    }
];

export const resolvers = {
  Query: {
    hello: () => "Hello from Apollo Server with Express + TypeScript 🚀",
    users: () => users,
  },

    Mutation: {
    createUser: (_:any, { name, email }:{name:string, email: string}) => {
      const newUser = { id: String(users.length + 1), name, email };
      users.push(newUser);
      return newUser;
    }
    },
};
