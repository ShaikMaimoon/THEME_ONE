import React, { useState } from 'react';
import { Plus, Search, MoreVertical, Building2, DollarSign, FolderKanban } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockClients } from '../mock/mockData';
import { cn } from '../utils/cn';

const Clients = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClients = mockClients.filter(client =>
    client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-green-50 text-green-700 border-green-200';
      case 'On Hold': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Clients' }]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Clients</h1>
          <p className="text-[#7A7A7A] mt-1">Manage client organizations and relationships</p>
        </div>
        <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
          <Plus className="w-4 h-4 mr-2" />
          New Client
        </Button>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
            <Input
              placeholder="Search clients by name or code..."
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
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Client Code</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Client Name</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Industry</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Type</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Account Manager</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Country</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Status</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Revenue (YTD)</th>
                <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Active Projects</th>
                <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                  <td className="p-4">
                    <span className="px-2 py-1 bg-[#F8F9FB] rounded text-xs font-mono font-medium text-[#1E1E1E]">
                      {client.code}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#1E1E1E] flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-sm font-medium text-[#1E1E1E]">{client.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{client.industry}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{client.type}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{client.accountManager}</td>
                  <td className="p-4 text-sm text-[#5A5A5A]">{client.country}</td>
                  <td className="p-4">
                    <span className={cn(
                      'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                      getStatusColor(client.status)
                    )}>
                      {client.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4 text-[#7A7A7A]" />
                      <span className="text-sm font-semibold text-[#1E1E1E]">
                        {client.revenue.toLocaleString()}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <FolderKanban className="w-4 h-4 text-[#7A7A7A]" />
                      <span className="text-sm font-medium text-[#1E1E1E]">{client.activeProjects}</span>
                    </div>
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

export default Clients;
