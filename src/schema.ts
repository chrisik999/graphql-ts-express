import { gql } from "graphql-tag";

//  Define Schema (GraphQL SDL)
export const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query{
    hello: String
    users: [User!]!
    user(id: ID!): User
  }

  type Mutation {
    createUser(name: String!, email: String!): User!
    updateUser(id:ID!, name:String, email:String): User
    deleteUser(id:ID!): User
  }
`;
