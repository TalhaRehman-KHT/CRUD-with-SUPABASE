import { supabase } from './creatClient.js'
import './App.css'
import "./index.css"
import { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'

function App() {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState({ name: "", age: "" });
  const [editingUserId, setEditingUserId] = useState(null); // Track editing ID

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const { data, error } = await supabase.from("users").select("*");
    if (error) {
      toast.error(`Error fetching users: ${error.message}`);
      return;
    }
    setUsers(data);
  }

  async function creatuser(event) {
    event.preventDefault();
    if (!user.name || !user.age) {
      toast.error("Please fill in all fields");
      return;
    }

    const { error } = await supabase
      .from("users")
      .insert([{ name: user.name, age: user.age }]);

    if (error) {
      toast.error(`Error creating user: ${error.message}`);
      return;
    }

    toast.success("User created successfully ✅");
    fetchUsers();
    setUser({ name: "", age: "" });
  }

  async function updateUser(event) {
    event.preventDefault();
    if (!user.name || !user.age) {
      toast.error("Please fill in all fields");
      return;
    }

    const { error } = await supabase
      .from("users")
      .update({ name: user.name, age: user.age })
      .eq('id', editingUserId);

    if (error) {
      toast.error(`Error updating user: ${error.message}`);
      return;
    }

    toast.success("User updated successfully ✏️");
    fetchUsers();
    setUser({ name: "", age: "" });
    setEditingUserId(null);
  }

  async function deleteUser(userId) {
    const { error } = await supabase
      .from("users")
      .delete()
      .eq('id', userId);

    if (error) {
      toast.error(`Error deleting user: ${error.message}`);
      return;
    }

    toast.success("User deleted successfully 🗑️");
    fetchUsers();
  }

  const handleChange = (event) => {
    setUser(prev => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
  };

  const startEditing = (u) => {
    setUser({ name: u.name, age: u.age });
    setEditingUserId(u.id);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Toaster position="top-right" reverseOrder={false} />

      <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">
        Supabase Users
      </h1>

      {/* Create / Update Form */}
      <form onSubmit={editingUserId ? updateUser : creatuser} className="flex flex-col md:flex-row items-center gap-4 mb-8 bg-white p-4 rounded-lg shadow-md max-w-lg mx-auto">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={user.name}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={user.age}
          onChange={handleChange}
          className="border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          type="submit"
          className={`text-white px-4 py-2 rounded-md transition-all duration-200 shadow-md ${editingUserId ? "bg-blue-500 hover:bg-blue-600" : "bg-purple-500 hover:bg-purple-600"}`}
        >
          {editingUserId ? "Save" : "Create"}
        </button>
        {editingUserId && (
          <button
            type="button"
            onClick={() => { setEditingUserId(null); setUser({ name: "", age: "" }); }}
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-md"
          >
            Cancel
          </button>
        )}
      </form>

      {/* Users Table */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="table-auto w-full border border-gray-300 bg-white">
          <thead className="bg-purple-500 text-white">
            <tr>
              <th className="px-4 py-2 border border-gray-300">ID</th>
              <th className="px-4 py-2 border border-gray-300">Name</th>
              <th className="px-4 py-2 border border-gray-300">Age</th>
              <th className="px-4 py-2 border border-gray-300">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-purple-100 transition">
                  <td className="px-4 py-2 border border-gray-300">{u.id}</td>
                  <td className="px-4 py-2 border border-gray-300">{u.name}</td>
                  <td className="px-4 py-2 border border-gray-300">{u.age}</td>
                  <td className="px-4 py-2 border border-gray-300 flex gap-2">
                    <button
                      onClick={() => startEditing(u)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md transition-all duration-200 shadow-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUser(u.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition-all duration-200 shadow-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
