// Define Resolvers (functions to handle queries)

import { users, User } from "./data";

// let users:User[] = [
//     { id: "1", name: "John Doe", email: "john@gmail.com"
//     },
//     { id: "2", name: "Jane Smith", email: "jane@gmail.com"
//     }
// ];

export const resolvers = {
    Query: {
    hello: () => "Hello from Apollo Server with Express + TypeScript 🚀",
    users: () => users,
        user:(_:any, args: { id: string }) => {
        return users.find(user => user.id === args.id)
        }
    },
    // Mutation resolvers
    Mutation: {
        createUser: (_:any, { name, email }:{name:string, email: string}) => {
        const newUser = { id: String(users.length + 1), name, email };
        users.push(newUser);
        return newUser;
        },
        updateUser:(_:any, args:{ id: string, name?: string, email?: string }) => {
        const user = users.find(user => user.id === args.id);
        if (!user) return null;
        if (args.name) user.name = args.name;
        if (args.email) user.email = args.email;
        return user;
        },
        deleteUser:(_:any, args:{ id: string }) => {
        const userIndex = users.findIndex(user => user.id === args.id);
        if (userIndex === -1) return null;
        const [deletedUser] = users.splice(userIndex, 1);
        return deletedUser;
      }
    },
}
