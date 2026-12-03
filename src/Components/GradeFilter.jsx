function GradeFilter({ selectedGrade, setSelectedGrade }) {
  return (
    <select
      value={selectedGrade}
      onChange={(e) => setSelectedGrade(e.target.value)}
      className="rounded-md border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-indigo-500"
    >
      <option value="All">All Grades</option>
      <option value="A">Grade A</option>
      <option value="B">Grade B</option>
      <option value="C">Grade C</option>
    </select>
  );
}

export default GradeFilter;
