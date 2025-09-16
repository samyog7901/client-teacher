"use client";

export default function PersonalDetails() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Personal Details</h1>

      <div className="bg-white shadow rounded-2xl p-6 max-w-3xl">
        {/* Profile Section */}
        <div className="flex items-center gap-6 mb-8">
          <img
            src="https://media.licdn.com/dms/image/v2/D4D03AQEiIdDwINWFzQ/profile-displayphoto-shrink_400_400/B4DZRA5yEzGkAg-/0/1736255677235?e=1760572800&v=beta&t=FyVR39ZcYG9XXjHb1rOJ5yFLMaxTerg6U-gCAkSXu14"
            alt="Profile"
            className="w-24 h-24 rounded-full border-4 border-green-500 shadow"
          />
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Samyog</h2>
            <p className="text-gray-500">Teacher</p>
            <button className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500">Full Name</label>
            <p className="mt-1 text-gray-800 font-semibold">Samyog Khadka</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Email</label>
            <p className="mt-1 text-gray-800 font-semibold">samyog1234@gmail.com</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Phone</label>
            <p className="mt-1 text-gray-800 font-semibold">+977-9812xxxxxx</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Date of Birth</label>
            <p className="mt-1 text-gray-800 font-semibold">12 March 1995</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Address</label>
            <p className="mt-1 text-gray-800 font-semibold">Kathmandu, Nepal</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Joined On</label>
            <p className="mt-1 text-gray-800 font-semibold">01 Jan 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
}
