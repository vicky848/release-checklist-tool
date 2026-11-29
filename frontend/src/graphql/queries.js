import { gql } from "@apollo/client";

export const GET_RELEASES = gql`
  query GetReleases {
    releases {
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