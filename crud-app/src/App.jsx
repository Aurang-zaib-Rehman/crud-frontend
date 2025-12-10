import { useState, useEffect } from "react";
import UserForm from "./component/UserForm";
import UserList from "./component/UserList";
import * as api from "./services/Api";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const loadUsers = async () => {
    const data = await api.getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 p-6 flex items-center justify-center">
      <div >
        <h1 className="text-4xl font-extrabold text-center mb-10 text-blue-700 drop-shadow-sm">
          CRUD Application
        </h1>

        {/* Form */}
        <div className="mb-10">
          <UserForm
            onSubmit={async (data) => {
              if (editingUser) {
                await api.updateUser(editingUser.id, data);
                setEditingUser(null);
              } else {
                await api.createUser(data);
              }
              loadUsers();
            }}
            initialData={editingUser}
          />
        </div>

        {/* List */}
        <UserList
          users={users}
          onEdit={(user) => setEditingUser(user)}
          onDelete={async (id) => {
            await api.deleteUser(id);
            loadUsers();
          }}
        />
      </div>
    </div>
  );
}
