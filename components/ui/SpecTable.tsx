export function SpecTable({ rows }: { rows: Record<string, string> }) {
  return (
    <table className="w-full border-collapse rounded-xl border border-subtle text-sm">
      <tbody>
        {Object.entries(rows).map(([key, value]) => (
          <tr key={key} className="border-b border-subtle last:border-b-0">
            <th scope="row" className="w-1/3 bg-panel px-4 py-3 text-left font-medium text-muted">
              {key}
            </th>
            <td className="px-4 py-3">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
