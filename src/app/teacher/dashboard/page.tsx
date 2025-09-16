// "use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BookOpen, Layers, PlayCircle } from "lucide-react";

export default function TeacherDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <h1 className="text-2xl font-bold text-green-800">Teacher Dashboard</h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="rounded-2xl shadow-xl transition-transform duration-300  hover:scale-105 hover:-translate-y-2  hover:shadow-indigo-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-indigo-600">Total Courses</CardTitle>
            <BookOpen className="h-5 w-5 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-900">3</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl  transition-transform duration-300  hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-green-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-green-600">Chapters</CardTitle>
            <Layers className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-900">15</p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl  transition-transform duration-300  hover:scale-105 hover:-translate-y-2 shadow-xl hover:shadow-orange-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-orange-600">Lessons</CardTitle>
            <PlayCircle className="h-5 w-5 text-amber-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-900">35</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Section */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
        <div className="space-y-8">
        <div className="p-4 border rounded-xl shadow-xm hover:scale-102 hover:bg-gray-50 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-sm text-gray-700">📌 Added lesson: <span className="font-semibold">Introduction to React</span></p>
            <p className="text-xs text-green-600">2 hours ago</p>
          </div>

          <div className="p-4 border rounded-xl shadow-xm hover:scale-102 hover:bg-gray-50 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-sm text-gray-700">📌 Updated chapter: <span className="font-semibold">Advanced React</span></p>
            <p className="text-xs text-green-600">5 hours ago</p>
          </div>

          <div className="p-4 border rounded-xl shadow-xm hover:scale-102 hover:bg-gray-50 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-sm text-gray-700">📌 Added a new course: <span className="font-semibold">Web Development with React</span></p>
            <p className="text-xs text-green-600">1 day ago</p>
          </div>
        </div>
      </div>
    </div>
  );
}
