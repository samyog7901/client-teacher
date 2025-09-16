"use client";

export default function AboutInstitute() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">About Digital Pathshala</h1>

      <div className="bg-white shadow rounded-2xl p-6 max-w-5xl mx-auto">
        {/* Logo + Intro */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKfAVMva8-dRgobMCTCa-citJlsvkuRJ28lhD6sO2HTZPM7eHr5UC8-NI_9OajkogGY_c&usqp=CAU"
            alt="Digital Pathshala Logo"
            className="w-28 h-28 rounded-xl border-2 border-green-600 shadow"
          />
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Digital Pathshala</h2>
            <p className="text-gray-600 mt-2">
              Digital Pathshala is a modern educational institute committed to
              providing quality learning experiences through digital platforms.
              We aim to transform traditional learning into a more interactive,
              accessible, and innovative process for both teachers and students.
            </p>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-green-50 rounded-xl p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-green-700">🎯 Mission</h3>
            <p className="text-gray-600 mt-2 text-sm">
              To make quality education accessible through technology-driven
              solutions and personalized learning.
            </p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-green-700">👁 Vision</h3>
            <p className="text-gray-600 mt-2 text-sm">
              To be the leading digital education platform that bridges the gap
              between knowledge and opportunity.
            </p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 shadow-sm">
            <h3 className="text-lg font-semibold text-green-700">💡 Core Values</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Innovation, inclusivity, and lifelong learning are the principles
              that guide our journey.
            </p>
          </div>
        </div>

        {/* Extra Section: What We Offer */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">📚 What We Offer</h3>
          <ul className="list-disc pl-5 text-gray-600 space-y-2 text-sm">
            <li>Comprehensive digital courses tailored to diverse learners</li>
            <li>Interactive tools for teachers and students</li>
            <li>Workshops, webinars, and hands-on training</li>
            <li>Career-focused programs to prepare students for the future</li>
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-8 border-t pt-4 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} Digital Pathshala. All rights reserved.
        </div>
      </div>
    </div>
  );
}
