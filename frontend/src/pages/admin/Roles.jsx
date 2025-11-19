import React, { useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import { mockRoles } from '../../mock/mockData';

const Roles = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRoles = mockRoles.filter(role =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <Breadcrumbs items={[
        { label: 'Admin', href: '/admin' },
        { label: 'Roles' }
      ]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Roles</h1>
          <p className="text-[#7A7A7A] mt-1">Manage user roles and permissions</p>
        </div>
        <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
          <Plus className="w-4 h-4 mr-2" />
          Add Role
        </Button>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
            <Input
              placeholder="Search roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-[#E7ECF2]"
            />
          </div>
        </CardContent>
      </Card>

      <div className="overflow-x-auto">
        <Card className="border-[#E7ECF2] shadow-sm">
          <table className="w-full">
            <thead className="bg-[#F8F9FB] border-b border-[#E7ECF2]">
              <tr>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Role ID</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Role Name</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Description</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Assigned Users</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Created By</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Created On</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Updated By</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Updated On</th>
                <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoles.map((role) => (
                <tr key={role.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                  <td className="p-4">
                    <span className="px-2 py-1 bg-[#F8F9FB] rounded text-xs font-mono font-medium text-[#1E1E1E]">
                      {role.code}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-semibold text-[#1E1E1E]">{role.name}</span>
                  </td>
                  <td className="p-4 text-sm text-[#5A5A5A] max-w-xs truncate">{role.description}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      {role.usersCount} users
                    </span>
                  </td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{role.createdBy}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{role.createdOn}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{role.updatedBy || '-'}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{role.updatedOn || '-'}</td>
                  <td className="p-4 text-right">
                    <Button size="icon" variant="ghost">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
};

export default Roles;
