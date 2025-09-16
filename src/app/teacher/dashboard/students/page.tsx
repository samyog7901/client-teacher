"use client";

export default function TeacherStudent() {
  const students = [
    { id: 1, name: "Sita Sharma", email: "sita@example.com", course: "Java Fundamentals" },
    { id: 2, name: "Ram Thapa", email: "ram@example.com", course: "React Development" },
    { id: 3, name: "Gita KC", email: "gita@example.com", course: "Database Management" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">👩‍🎓 My Students</h1>

      <div className="bg-white shadow rounded-2xl overflow-hidden">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Enrolled Course</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-green-50 transition">
                <td className="px-6 py-3 font-medium text-gray-800">{student.name}</td>
                <td className="px-6 py-3 text-gray-600">{student.email}</td>
                <td className="px-6 py-3 text-gray-600">{student.course}</td>
                <td className="px-6 py-3">
                  <button className="px-3 py-1 text-xs bg-green-600 text-white rounded-lg hover:bg-green-700">
                    View
                  </button>
                  <button className="ml-2 px-3 py-1 text-xs bg-red-500 text-white rounded-lg hover:bg-red-600">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
