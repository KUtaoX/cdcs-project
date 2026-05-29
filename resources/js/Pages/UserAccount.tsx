import { Button } from "@/components/ui/button";
import { Link, useForm } from "@inertiajs/react";
import React from "react";
import { route } from "ziggy-js";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Permission {
  mailIn: boolean;
  mailOut: boolean;
  mailDwg: boolean;
  canAdd: boolean;
  canDelete: boolean;
  confidential: boolean;
  admin: boolean;
  user: boolean;
  insider: boolean;
  outsider: boolean;
}

interface UserAccountProps {
  users: User[];
  permissions?: Record<number, Permission>;
}

const UserAccount: React.FC<UserAccountProps> = ({ users, permissions = {} }) => {
  const { data, setData, post, processing } = useForm({
    permissions: users.map(user => ({
      id: user.id,
      mailIn: !!permissions[user.id]?.mailIn,
      mailOut: !!permissions[user.id]?.mailOut,
      mailDwg: !!permissions[user.id]?.mailDwg,
      canAdd: !!permissions[user.id]?.canAdd,
      canDelete: !!permissions[user.id]?.canDelete,
      confidential: !!permissions[user.id]?.confidential,
      admin: !!permissions[user.id]?.admin,
      user: !!permissions[user.id]?.user,
      insider: !!permissions[user.id]?.insider,
      outsider: !!permissions[user.id]?.outsider,
    })),
  });

  const toggle = (userId: number, field: keyof Permission) => {
    setData({
      permissions: data.permissions.map(p =>
        p.id === userId ? { ...p, [field]: !Boolean(p[field]) } : p
      ),
    });
  };

  const handleSave = () => {
    post(route("users.updatePermissions"));
  };

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">User Account</h1>
        <div className="flex gap-2">
          <Button variant="default" onClick={handleSave} disabled={processing}>
            Save Permission
          </Button>
          <Link href={route("dashboard")}>
            <Button variant="outline">Close</Button>
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg shadow">
        <table className="min-w-full text-sm text-gray-700 dark:text-gray-200">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100">
              <th className="px-4 py-2 text-left">#</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-center">Admin</th>
              <th className="px-4 py-2 text-center">User</th>
              <th className="px-4 py-2 text-center">Mail In</th>
              <th className="px-4 py-2 text-center">Mail Out</th>
              <th className="px-4 py-2 text-center">Mail Dwg</th>
              <th className="px-4 py-2 text-center">Can Add</th>
              <th className="px-4 py-2 text-center">Can Delete</th>
              <th className="px-4 py-2 text-center">Insider</th>
              <th className="px-4 py-2 text-center">Outsider</th>
              <th className="px-4 py-2 text-center">Confidential</th>
            </tr>
          </thead>
          <tbody>
            {data.permissions.map((perm, index) => {
              const user = users.find(u => u.id === perm.id)!;
              return (
                <tr key={user.id} className={index % 2 === 0 ? "bg-gray-50 dark:bg-gray-900" : ""}>
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{user.name}</td>
                  <td className="px-4 py-2">{user.email}</td>

                  {(["admin", "user","mailIn", "mailOut", "mailDwg", "canAdd", "canDelete", "insider", "outsider", "confidential"] as (keyof Permission)[]).map(field => (
                    <td key={field} className="px-4 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={!!perm[field]}
                        onChange={() => toggle(user.id, field)}
                      />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserAccount;




