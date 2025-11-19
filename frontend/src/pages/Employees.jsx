import React, { useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockUsers } from '../mock/mockData';
import { cn } from '../utils/cn';

const Employees = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEmployees = mockUsers.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Employees' }]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Employees</h1>
          <p className="text-[#7A7A7A] mt-1">Manage employee records and information</p>
        </div>
        <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
          <Plus className="w-4 h-4 mr-2" />
          New Employee
        </Button>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
            <Input
              placeholder="Search employees by name, email, or ID..."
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
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Employee ID</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Name</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Username</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Email</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Department</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Designation</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Role</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Status</th>
                <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                  <td className="p-4">
                    <span className="px-2 py-1 bg-[#F8F9FB] rounded text-xs font-mono font-medium text-[#1E1E1E]">
                      {employee.id}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#1E1E1E] flex items-center justify-center text-white text-sm font-semibold">
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-[#1E1E1E]">{employee.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{employee.username}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{employee.email}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{employee.department}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{employee.designation}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                      {employee.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                      employee.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-700 border-gray-200'
                    )}>
                      {employee.status}
                    </span>
                  </td>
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

export default Employees;
