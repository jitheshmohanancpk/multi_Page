import { useParams, useNavigate } from "react-router-dom";

function UsersDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-8 border m-4 rounded-lg bg-white shadow-md">
      <h2 className="text-xl font-bold">User Details</h2>
      <p className="mt-2 text-gray-700">Displaying information for User ID: <span className="font-bold">{id}</span></p>
      
      <button 
        onClick={() => navigate("/users")}
        className="mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        Go Back
      </button>
    </div>
  );
}
export default UsersDetails;