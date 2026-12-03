function SortStudents({ sortBy, setSortBy }) {
  return (
    <select
      value={sortBy}
      onChange={(e) => setSortBy(e.target.value)}
      className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-indigo-500"
    >
      <option value="default">Sort Students</option>
      <option value="name">Name (A-Z)</option>
      <option value="high">Score (Highest to Lowest)</option>
      <option value="low">Score (Lowest to Highest)</option>
    </select>
  );
}

export default SortStudents;
