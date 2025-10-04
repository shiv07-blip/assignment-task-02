import { gql } from '@apollo/client';

export const GET_USER_DB_LIST = gql`
  query GetUserDbList($page: Int, $pageSize: Int) {
    userDbs(pagination: { page: $page, pageSize: $pageSize }) {
      data {
        id
        attributes {
          name
          email
          role
          createdAt
          updatedAt
        }
      }
      meta {
        pagination {
          total
          page
          pageSize
          pageCount
        }
      }
    }
  }
`;