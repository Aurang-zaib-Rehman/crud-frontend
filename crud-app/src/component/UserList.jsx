import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const UserList = ({ users, onEdit, onDelete }) => {
  return (
    <div className="bg-white/70 backdrop-blur-xl p-6 rounded-3xl shadow-xl border border-gray-200">
      <h2 className="text-3xl font-semibold mb-6 text-gray-800">
        Users List
      </h2>

      {users.length === 0 ? (
        <p className="text-gray-500 text-lg text-center py-6">
          No users found.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="p-4 text-left">ID</th>
                <th className="p-4 text-left">Name</th>
                <th className="p-4 text-left">Email</th>
                <th className="p-4 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4">{user.id}</td>
                  <td className="p-4 font-medium">{user.name}</td>
                  <td className="p-4 text-gray-600">{user.email}</td>

                  <td className="p-4 flex items-center gap-3">
                    <button
                      onClick={() => onEdit(user)}
                      className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => onDelete(user.id)}
                      className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-full transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserList;
