/**
 * Data Table Component
 * Displays quarterly data in tabular format
 * - 3 rows of data
 * - 12 columns (one for each quarter)
 * - Data aligns with chart visualization
 */
const DataTable = ({ quarterlyData }) => {
  return (
    <div className="bg-slate-900/30 backdrop-blur-sm border border-cyan-500/20 rounded-lg p-6">
      <div className="overflow-x-auto">
        <table className="w-full" style={{ fontSize: '10px' }}>
          <thead>
            <tr className="border-b border-cyan-500/20">
              <th className="text-left text-gray-400 font-normal py-1.5 px-4 w-24"></th>
              {quarterlyData.map((q) => (
                <th key={q.quarter} className="text-right text-gray-400 font-normal py-1.5 px-6 min-w-[90px]">
                  {q.quarter}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-cyan-500/20">
              <td className="text-gray-300 py-1.5 px-4 font-normal">Data 1</td>
              {quarterlyData.map((q, idx) => (
                <td key={idx} className="text-right text-white py-1.5 px-6">
                  {Math.floor((q.consumption || q.forecast || 0) * 1.1).toLocaleString()}
                </td>
              ))}
            </tr>
            <tr className="border-b border-cyan-500/20">
              <td className="text-gray-300 py-1.5 px-4 font-normal">Data 2</td>
              {quarterlyData.map((q, idx) => (
                <td key={idx} className="text-right text-white py-1.5 px-6">
                  {Math.floor((q.consumption || q.forecast || 0) * 0.85).toLocaleString()}
                </td>
              ))}
            </tr>
            <tr>
              <td className="text-gray-300 py-1.5 px-4 font-normal">Data 3</td>
              {quarterlyData.map((q, idx) => (
                <td key={idx} className="text-right text-white py-1.5 px-6">
                  {Math.floor((q.consumption || q.forecast || 0) * 1.25).toLocaleString()}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
