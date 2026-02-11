import { Link } from "react-router-dom";

function About() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-4 text-center">
        About This Application
      </h1>
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <p className="text-gray-700 leading-relaxed mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam nulla quasi, repellendus iure sequi velit eveniet suscipit expedita natus! Minima quis ducimus tempora impedit aliquid alias. Dolor impedit maiores dolorum!.
        </p>
        <p className="text-gray-700 leading-relaxed mb-6">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos recusandae eaque, cupiditate nesciunt iusto a dicta porro? Consequuntur nobis eum est itaque earum, quidem, alias, vel doloremque voluptatem perspiciatis illo..
        </p>
        
        <div className="text-center">
          <Link 
            to="/" 
            className="inline-block text-blue-600 font-semibold hover:underline"
          >
            ← Back to Home Page
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;