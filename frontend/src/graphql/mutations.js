
import { gql } from "@apollo/client";

// Create Release
export const CREATE_RELEASE = gql`
  mutation CreateRelease(
    $name: String!
    $releaseDate: String!
    $additionalInfo: String
  ) {
    createRelease(
      name: $name
      releaseDate: $releaseDate
      additionalInfo: $additionalInfo
    ) {
      id
      name
      releaseDate
      additionalInfo
      completedSteps
      steps
      status
    }
  }
`;

// Toggle Checklist Step
export const TOGGLE_RELEASE_STEP = gql`
  mutation ToggleReleaseStep($id: ID!, $stepIndex: Int!) {
    toggleReleaseStep(id: $id, stepIndex: $stepIndex) {
      id
      name
      releaseDate
      additionalInfo
      completedSteps
      steps
      status
    }
  }
`;

// Update Release Information
export const UPDATE_RELEASE_INFO = gql`
  mutation UpdateReleaseInfo($id: ID!, $additionalInfo: String!) {
    updateReleaseInfo(id: $id, additionalInfo: $additionalInfo) {
      id
      name
      releaseDate
      additionalInfo
      completedSteps
      steps
      status
    }
  }
`;


export const DELETE_RELEASE = gql`
  mutation DeleteRelease($id: ID!) {
    deleteRelease(id: $id)
  }
`;
