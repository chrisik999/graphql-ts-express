export interface User {
  id: string;
  name: string;
  email: string;
}

export const users: User[] = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
  { id: "1", name: "John Doe", email: "john@gmail.com"},
  { id: "2", name: "Jane Smith", email: "jane@gmail.com"}
];