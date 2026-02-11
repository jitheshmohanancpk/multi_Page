import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen p-8 max-w-2xl mx-auto text-center">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">
        Welcome to User's App
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        This application provides comprehensive insights and detailed profiles of industry professionals.
      </p>
      
      <div className="flex justify-center gap-4">
        <Link 
          to="/users" 
          className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          View Users List
        </Link>
        <Link 
          to="/about" 
          className="bg-gray-200 text-gray-800 px-6 py-2 rounded shadow hover:bg-gray-300 transition"
        >
          About the App
        </Link>
      </div>
    </div>
  );
}

export default Home;