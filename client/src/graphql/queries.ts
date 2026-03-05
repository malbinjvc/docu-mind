import { gql } from '@apollo/client';

export const ME = gql`
  query Me {
    me {
      _id
      email
      name
      createdAt
    }
  }
`;

export const GET_DOCUMENTS = gql`
  query GetDocuments($collectionId: ID) {
    documents(collectionId: $collectionId) {
      _id
      title
      content
      summary
      tags
      collectionId
      createdAt
      updatedAt
    }
  }
`;

export const GET_DOCUMENT = gql`
  query GetDocument($id: ID!) {
    document(id: $id) {
      _id
      title
      content
      summary
      tags
      collectionId
      createdAt
      updatedAt
    }
  }
`;

export const GET_COLLECTIONS = gql`
  query GetCollections {
    collections {
      _id
      name
      description
      color
      createdAt
      updatedAt
    }
  }
`;

export const GET_COLLECTION = gql`
  query GetCollection($id: ID!) {
    collection(id: $id) {
      _id
      name
      description
      color
      createdAt
      updatedAt
    }
  }
`;

export const SEARCH_DOCUMENTS = gql`
  query SearchDocuments($query: String!, $limit: Int) {
    search(query: $query, limit: $limit) {
      _id
      title
      content
      summary
      tags
      createdAt
    }
  }
`;

export const GET_CHAT_HISTORY = gql`
  query GetChatHistory($collectionId: ID!) {
    chatHistory(collectionId: $collectionId) {
      _id
      role
      content
      createdAt
    }
  }
`;
