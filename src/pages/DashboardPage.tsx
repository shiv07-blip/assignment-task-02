import React, { useMemo, useState } from 'react';
import { useQuery } from '@apollo/client';
import { GET_USER_DB_LIST } from '../apollo/operations/userDB';
import { DataTable } from '../components/DataTable';

type UserDbItem = {
  id: string;
  name?: string | null;
  email?: string | null;
  role?: string | null;
  createdAt?: string | null;
  [key: string]: any;
};

const DashboardPage: React.FC = () => {
  const [page, setPage] = useState<number>(1);
  const pageSize = 20;

  const { data, loading, error, refetch } = useQuery(GET_USER_DB_LIST, {
    variables: { page, pageSize },
    fetchPolicy: 'cache-and-network',
  });

  const rows: UserDbItem[] = useMemo(() => {
    const items = data?.userDbs?.data ?? [];
    return items.map((node: any) => ({
      id: node.id,
      ...(node.attributes || {}),
    }));
  }, [data]);

  const pagination = data?.userDbs?.meta?.pagination;

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p className="small">Below is the data from the user-db collection via GraphQL.</p>

      {error ? (
        <div className="card" style={{ color: '#ef4444' }}>
          Failed to load data: {error.message}
          <div className="mt-16">
            <button className="btn" onClick={() => refetch()}>Retry</button>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-16">
            <DataTable<UserDbItem>
              columns={[
                { key: 'name', header: 'Name' },
                { key: 'email', header: 'Email' },
                { key: 'role', header: 'Role' },
                { key: 'createdAt', header: 'Created At' },
              ]}
              data={rows}
              loading={loading}
              emptyMessage="No users found."
            />
          </div>

          <div className="flex mt-16">
            <button className="btn" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
              Prev
            </button>
            <div className="small">
              Page {pagination?.page ?? page} of {pagination?.pageCount ?? '-'}
              {' '}• Total: {pagination?.total ?? '-'}
            </div>
            <button
              className="btn"
              disabled={pagination && page >= pagination.pageCount}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DashboardPage;