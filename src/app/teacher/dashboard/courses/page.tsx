"use client";

export default function TeacherCourse() {
  const courses = [
    {
      id: 1,
      name: "Java Fundamentals",
      description: "Learn the basics of Java programming.",
      duration: "3 months",
      students: 42,
    },
    {
      id: 2,
      name: "Web Development with React",
      description: "Build modern web apps with React & Tailwind.",
      duration: "2 months",
      students: 56,
    },
    {
      id: 3,
      name: "Database Management",
      description: "Understand MySQL and relational databases.",
      duration: "1.5 months",
      students: 30,
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">📚 My Courses</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5"
          >
            <h2 className="text-lg font-semibold text-green-700">{course.name}</h2>
            <p className="text-gray-600 mt-2 text-sm">{course.description}</p>
            <div className="mt-3 text-sm text-gray-500">
              ⏳ {course.duration} | 👩‍🎓 {course.students} students
            </div>
            <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
