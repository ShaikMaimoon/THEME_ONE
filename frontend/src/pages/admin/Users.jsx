import React, { useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import { mockUsers } from '../../mock/mockData';
import { cn } from '../../utils/cn';

const Users = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <Breadcrumbs items={[
        { label: 'Admin', href: '/admin' },
        { label: 'Users' }
      ]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Users</h1>
          <p className="text-[#7A7A7A] mt-1">Manage system users and access</p>
        </div>
        <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
            <Input
              placeholder="Search users..."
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
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">User ID</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Username</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Linked Employee</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Type</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Status</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Role</th>
                <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                  <td className="p-4">
                    <span className="px-2 py-1 bg-[#F8F9FB] rounded text-xs font-mono font-medium text-[#1E1E1E]">
                      {user.id}
                    </span>
                  </td>
                  <td className="p-4 text-sm font-medium text-[#1E1E1E]">{user.username}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{user.name}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{user.type}</td>
                  <td className="p-4">
                    <span className={cn(
                      'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                      user.status === 'Active' 
                        ? 'bg-green-50 text-green-700 border-green-200'
                        : 'bg-gray-50 text-gray-700 border-gray-200'
                    )}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{user.role}</td>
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

export default Users;
