import { useMemo, useState } from "react";
import Grade from "./Components/Grade";
import GradeFilter from "./Components/GradeFilter";
import SortStudents from "./Components/SortStudents";

const students = [
  { id: 1, name: "Ahmad", age: 24, score: 90 },
  { id: 2, name: "Ali", age: 20, score: 85 },
  { id: 3, name: "Sara", age: 19, score: 95 },
  { id: 4, name: "Nilofar", age: 23, score: 98 },
  { id: 5, name: "Jamila", age: 21, score: 98 },
  { id: 6, name: "Zahra", age: 18, score: 95 },
  { id: 7, name: "Orya", age: 22, score: 93 },
  { id: 8, name: "Karim", age: 16, score: 99 },
  { id: 9, name: "Zainab", age: 26, score: 70 },
  { id: 10, name: "Khalid", age: 20, score: 85 },
  { id: 11, name: "Omar", age: 20, score: 70 },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Filter and Sort Students
  const sortedStudents = useMemo(() => {
    const result = students.filter((student) => {
      const matchesSearch = student.name
        .toLowerCase()
        .includes(search.toLowerCase());

      let matchesGrade = true;

      if (selectedGrade === "A") {
        matchesGrade = student.score >= 90;
      } else if (selectedGrade === "B") {
        matchesGrade = student.score >= 80 && student.score < 90;
      } else if (selectedGrade === "C") {
        matchesGrade = student.score >= 70 && student.score < 80;
      }

      return matchesSearch && matchesGrade;
    });

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "high") {
      result.sort((a, b) => b.score - a.score);
    } else if (sortBy === "low") {
      result.sort((a, b) => a.score - b.score);
    }

    return result;
  }, [search, selectedGrade, sortBy]);

  // Statistics
  const statistics = useMemo(() => {
    const total = students.length;

    const totalScore = students.reduce((sum, student) => {
      return sum + student.score;
    }, 0);

    const average = totalScore / total;

    const highest = Math.max(...students.map((student) => student.score));

    const passed = students.filter((student) => student.score >= 50).length;

    return {
      total,
      average,
      highest,
      passed,
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-slate-800">
            Student Management
          </h1>

          <p className="mt-2 text-slate-500">
            Search, filter and sort students
          </p>
        </div>

        {/* Statistics Dashboard */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Students */}
          <div className="rounded-lg bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Students</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {statistics.total}
            </h2>
          </div>

          {/* Average Score */}
          <div className="rounded-lg bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Average Score</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {statistics.average.toFixed(1)}%
            </h2>
          </div>

          {/* Highest Score */}
          <div className="rounded-lg bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Highest Score</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {statistics.highest}%
            </h2>
          </div>

          {/* Passed Students */}
          <div className="rounded-lg bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Students Passed</p>

            <h2 className="mt-2 text-3xl font-bold text-slate-800">
              {statistics.passed}
            </h2>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-lg bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row">
            {/* Search */}
            <input
              type="text"
              placeholder="Search student..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-md border border-slate-300 px-4 py-3 text-base outline-none focus:border-indigo-500 md:flex-1"
            />

            {/* Grade Filter */}
            <GradeFilter
              selectedGrade={selectedGrade}
              setSelectedGrade={setSelectedGrade}
            />

            {/* Sort */}
            <SortStudents sortBy={sortBy} setSortBy={setSortBy} />
          </div>

          <p className="mt-3 text-sm text-slate-500">
            {sortedStudents.length} students found
          </p>
        </div>

        {/* Students Table */}
        {sortedStudents.length > 0 ? (
          <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
            <table className="w-full text-left">
              <thead className="border-b bg-slate-50">
                <tr>
                  <th className="px-5 py-4 font-semibold text-slate-700">Id</th>

                  <th className="px-5 py-4 font-semibold text-slate-700">
                    Name
                  </th>

                  <th className="px-5 py-4 font-semibold text-slate-700">
                    Age
                  </th>

                  <th className="px-5 py-4 font-semibold text-slate-700">
                    Score
                  </th>

                  <th className="px-5 py-4 font-semibold text-slate-700">
                    Grade
                  </th>
                </tr>
              </thead>

              <tbody>
                {sortedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b last:border-b-0 hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-slate-600">{student.id}</td>

                    <td className="px-5 py-4 font-medium text-slate-800">
                      {student.name}
                    </td>

                    <td className="px-5 py-4 text-slate-600">{student.age}</td>

                    <td className="px-5 py-4 text-slate-600">
                      {student.score}
                    </td>

                    <td className="px-5 py-4 font-semibold">
                      <Grade score={student.score} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-lg bg-white p-8 text-center shadow-sm">
            <p className="text-lg text-slate-500">No students found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
