export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-20 py-6 shadow-sm bg-white">

      <div className="flex items-center gap-3">

        <div className="w-12 h-12 rounded-full bg-yellow-700 flex items-center justify-center text-white font-bold text-xl">
  JG
</div>

        <div>

          <h1 className="text-2xl font-bold text-yellow-700">
            Judiciary Gold
          </h1>

          <p className="text-xs text-gray-500">
            Crack Judiciary with Confidence
          </p>

        </div>

      </div>

      <ul className="flex gap-8 text-gray-700">

        <li className="cursor-pointer hover:text-yellow-700">
          Home
        </li>

        <li>Courses</li>

        <li>Results</li>

        <li>Faculty</li>

        <li>About</li>

        <li>Contact</li>

      </ul>

      <button className="bg-yellow-700 text-white px-6 py-3 rounded-xl hover:bg-yellow-800 transition">

        Enroll Now →

      </button>

    </nav>
  );
}