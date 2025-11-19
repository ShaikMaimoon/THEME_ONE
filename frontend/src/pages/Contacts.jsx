import React, { useState } from 'react';
import { Plus, Search, MoreVertical, Mail, Phone } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockContacts } from '../mock/mockData';
import { cn } from '../utils/cn';

const Contacts = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = mockContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    return status === 'Active' 
      ? 'bg-green-50 text-green-700 border-green-200'
      : 'bg-gray-50 text-gray-700 border-gray-200';
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Contacts' }]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Contacts</h1>
          <p className="text-[#7A7A7A] mt-1">Manage client contacts and stakeholders</p>
        </div>
        <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
          <Plus className="w-4 h-4 mr-2" />
          New Contact
        </Button>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
            <Input
              placeholder="Search contacts by name, email, or client..."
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
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Name</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Title</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Client</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Department</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Role</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Email</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Phone</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Status</th>
                <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredContacts.map((contact) => (
                <tr key={contact.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#1E1E1E] flex items-center justify-center text-white text-sm font-semibold">
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-[#1E1E1E]">{contact.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{contact.title}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{contact.client}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{contact.department}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                      {contact.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-sm text-[#5A5A5A]">
                      <Mail className="w-4 h-4" />
                      <span>{contact.email}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-sm text-[#5A5A5A]">
                      <Phone className="w-4 h-4" />
                      <span>{contact.phone}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                      getStatusColor(contact.status)
                    )}>
                      {contact.status}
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

export default Contacts;
