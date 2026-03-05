import { gql } from '@apollo/client';

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      accessToken
      userId
    }
  }
`;

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      userId
    }
  }
`;

export const CREATE_DOCUMENT = gql`
  mutation CreateDocument($input: CreateDocumentInput!) {
    createDocument(input: $input) {
      _id
      title
      content
      tags
      createdAt
    }
  }
`;

export const UPDATE_DOCUMENT = gql`
  mutation UpdateDocument($id: ID!, $input: UpdateDocumentInput!) {
    updateDocument(id: $id, input: $input) {
      _id
      title
      content
      summary
      tags
      updatedAt
    }
  }
`;

export const DELETE_DOCUMENT = gql`
  mutation DeleteDocument($id: ID!) {
    deleteDocument(id: $id)
  }
`;

export const CREATE_COLLECTION = gql`
  mutation CreateCollection($input: CreateCollectionInput!) {
    createCollection(input: $input) {
      _id
      name
      description
      color
      createdAt
    }
  }
`;

export const UPDATE_COLLECTION = gql`
  mutation UpdateCollection($id: ID!, $input: UpdateCollectionInput!) {
    updateCollection(id: $id, input: $input) {
      _id
      name
      description
      color
      updatedAt
    }
  }
`;

export const DELETE_COLLECTION = gql`
  mutation DeleteCollection($id: ID!) {
    deleteCollection(id: $id)
  }
`;

export const SUMMARIZE_DOCUMENT = gql`
  mutation SummarizeDocument($id: ID!) {
    summarizeDocument(id: $id)
  }
`;

export const AUTO_TAG = gql`
  mutation AutoTag($id: ID!) {
    autoTag(id: $id)
  }
`;

export const ASK_QUESTION = gql`
  mutation AskQuestion($collectionId: ID!, $question: String!) {
    askQuestion(collectionId: $collectionId, question: $question)
  }
`;
