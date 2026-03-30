"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

// TYPES

type ModulePermissions = {
  module: string;
  permissions: string[]; // e.g., ["create", "view", "edit", "delete"]
};

type Role = {
  id: number;
  name: string;
  modules: ModulePermissions[];
};

// MOCK DATA
const initialRoles: Role[] = [
  {
    id: 1,
    name: "Admin",
    modules: [
      { module: "Inventory", permissions: ["create", "view", "restock"] },
      { module: "Products", permissions: ["create", "view", "edit", "delete"] },
    ],
  },
];

const allModules = [
  { name: "Inventory", perms: ["create", "view", "restock"] },
  { name: "Products", perms: ["create", "view", "edit", "delete"] },
  { name: "Categories", perms: ["create", "view", "edit", "delete"] },
  { name: "Customers", perms: ["create", "view", "edit", "delete"] },
  { name: "Staff", perms: ["create", "view", "edit", "delete"] },
];

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Role | null>(null);
  const [roleName, setRoleName] = useState("");
  const [selectedModules, setSelectedModules] = useState<ModulePermissions[]>([]);

  const handleModulePermissionChange = (moduleName: string, perm: string, checked: boolean) => {
    setSelectedModules(prev => {
      const modIndex = prev.findIndex(m => m.module === moduleName);
      if (modIndex === -1) {
        // module not yet added
        return [...prev, { module: moduleName, permissions: checked ? [perm] : [] }];
      } else {
        const newPerms = checked
          ? [...prev[modIndex].permissions, perm]
          : prev[modIndex].permissions.filter(p => p !== perm);
        const updated = [...prev];
        updated[modIndex] = { module: moduleName, permissions: newPerms };
        return updated;
      }
    });
  };

  const handleSubmit = () => {
    if (!roleName) return;

    if (editing) {
      setRoles(prev => prev.map(r => r.id === editing.id ? { ...r, name: roleName, modules: selectedModules } : r));
    } else {
      setRoles(prev => [...prev, { id: Date.now(), name: roleName, modules: selectedModules }]);
    }

    setOpen(false);
    setEditing(null);
    setRoleName("");
    setSelectedModules([]);
  };

  const handleEdit = (role: Role) => {
    setEditing(role);
    setRoleName(role.name);
    setSelectedModules(role.modules);
    setOpen(true);
  };

  const handleDelete = (id: number) => {
    setRoles(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Roles & Permissions</h1>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditing(null); setRoleName(""); setSelectedModules([]); }}>Add Role</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? "Edit Role" : "Create Role"}</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">
              <Input placeholder="Role Name" value={roleName} onChange={e => setRoleName(e.target.value)} />

              <div className="space-y-2">
                {allModules.map(module => (
                  <div key={module.name} className="space-x-2">
                    <p className="font-semibold">{module.name}</p>
                    <div className="flex flex-wrap gap-2">
                      {module.perms.map(perm => (
                        <label key={perm} className="flex items-center space-x-1">
                          <Checkbox
                            checked={selectedModules.find(m => m.module === module.name)?.permissions.includes(perm) || false}
                            onCheckedChange={(checked) => handleModulePermissionChange(module.name, perm, !!checked)}
                          />
                          <span>{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <DialogFooter>
              <Button onClick={handleSubmit}>{editing ? "Save Changes" : "Create"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {roles.map(role => (
          <Card key={role.id} className="rounded-2xl shadow">
            <CardContent className="space-y-3">
              <h2 className="text-lg font-semibold">{role.name}</h2>
              <div className="space-y-1">
                {role.modules.map(m => (
                  <p key={m.module}><span className="font-semibold">{m.module}:</span> {m.permissions.join(", ")}</p>
                ))}
              </div>

              <Button variant="outline" className="w-full" onClick={() => handleEdit(role)}>Edit</Button>
              <Button variant="destructive" className="w-full" onClick={() => handleDelete(role.id)}>Delete</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
