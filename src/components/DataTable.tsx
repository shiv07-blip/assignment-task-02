import React from 'react';

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
}
interface Props<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
}
export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  loading,
  emptyMessage = 'No data found.'
}: Props<T>) {
  if (loading) return <div className="card center" style={{ minHeight: 120 }}>Loading...</div>;
  if (!data?.length) return <div className="card">{emptyMessage}</div>;

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            {columns.map(c => (
              <th key={c.key}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={(row.id as string) ?? idx}>
              {columns.map(c => (
                <td key={c.key}>
                  {c.render ? c.render(row) : (row as any)[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}