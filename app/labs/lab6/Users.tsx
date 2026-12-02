"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const USERS_API = `${HTTP_SERVER}/api/users`;
const axiosWithCredentials = axios.create({ withCredentials: true });

type User = {
  _id: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  email?: string;
};

export default function Lab6Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const request = async (params?: { role?: string; name?: string }) => {
    setError("");
    try {
      const { data } = await axiosWithCredentials.get<User[]>(USERS_API, { params });
      setUsers(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  const fetchUsers = () => request();

  useEffect(() => {
    axiosWithCredentials
      .get<User[]>(USERS_API)
      .then(({ data }) => setUsers(data))
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  const filterUsersByRole = async (role: string) => {
    setRole(role);
    if (role) await request({ role });
    else await fetchUsers();
  };

  const filterUsersByName = async (name: string) => {
    setName(name);
    if (name) await request({ name });
    else await fetchUsers();
  };

  const createUser = async () => {
    setError("");
    try {
      const { data } = await axiosWithCredentials.post<User>(USERS_API, {
        firstName: "New",
        lastName: `User ${users.length + 1}`,
        username: `newuser${Date.now()}`,
        password: "password123",
        email: `newuser${Date.now()}@example.com`,
        role: "STUDENT",
      });
      setUsers([...users, data]);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <div id="wd-lab6-users">
      <button onClick={() => void createUser()} type="button" className="wd-add-people float-end rounded bg-red-600 px-3 py-1.5 text-sm text-white">
        <FaPlus className="me-2 inline" />
        Users
      </button>
      <h3>Users</h3>
      <input onChange={(e) => void filterUsersByName(e.target.value)} value={name} placeholder="Search people" className="wd-filter-by-name me-2 mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1" />
      <select onChange={(e) => void filterUsersByRole(e.target.value)} value={role} className="wd-select-role mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1">
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      {error && <p className="text-red-600">Request failed: {error}</p>}
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">{user.firstName} {user.lastName}</td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
