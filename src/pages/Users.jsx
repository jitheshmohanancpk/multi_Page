import { Link } from "react-router-dom";

const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Arun Kumar', email: 'arun@example.com' },
];

function Users() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Users List</h1>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="border p-3 rounded shadow-sm hover:bg-gray-50">
            <Link to={`/users/${user.id}`} className="text-blue-600 font-medium">
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Users;