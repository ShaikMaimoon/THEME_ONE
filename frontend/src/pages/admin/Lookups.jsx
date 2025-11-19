import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import Breadcrumbs from '../../components/layout/Breadcrumbs';
import { mockLookups } from '../../mock/mockData';

const Lookups = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDesignations = mockLookups.designations.filter(item =>
    item.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.dbName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDepartments = mockLookups.departments.filter(item =>
    item.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.dbName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <Breadcrumbs items={[
        { label: 'Admin', href: '/admin' },
        { label: 'Lookups' }
      ]} />
      
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1E1E1E]">Lookups</h1>
        <p className="text-[#7A7A7A] mt-1">Manage system lookup values and configurations</p>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
            <Input
              placeholder="Search lookup values..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-[#E7ECF2]"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="designations">
        <TabsList className="bg-white border-b border-[#E7ECF2] w-full justify-start rounded-none h-auto p-0 mb-6">
          <TabsTrigger 
            value="designations" 
            className="data-[state=active]:border-b-2 data-[state=active]:border-[#1E1E1E] rounded-none px-6 py-3"
          >
            Designations ({filteredDesignations.length})
          </TabsTrigger>
          <TabsTrigger 
            value="departments"
            className="data-[state=active]:border-b-2 data-[state=active]:border-[#1E1E1E] rounded-none px-6 py-3"
          >
            Departments ({filteredDepartments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="designations">
          <Card className="border-[#E7ECF2] shadow-sm">
            <CardHeader className="border-b border-[#E7ECF2] bg-[#F8F9FB]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#1E1E1E]">Designation</h3>
                <Button size="sm" className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F8F9FB] border-b border-[#E7ECF2]">
                  <tr>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Code</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Display Name</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">DB Name</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Description</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Value Type</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">LookupList Id</th>
                    <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDesignations.map((item, index) => (
                    <tr key={index} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                      <td className="p-4">
                        <span className="px-2 py-1 bg-[#F8F9FB] rounded text-xs font-mono font-medium text-[#1E1E1E]">
                          {item.code}
                        </span>
                      </td>
                      <td className="p-4 text-sm font-medium text-[#1E1E1E]">{item.displayName}</td>
                      <td className="p-4 text-sm text-[#5A5A5A]">{item.dbName}</td>
                      <td className="p-4 text-sm text-[#5A5A5A]">{item.description}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          {item.valueType}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-[#5A5A5A]">{item.lookupListId}</td>
                      <td className="p-4 text-right">
                        <Button size="sm" variant="ghost" className="text-[#5A5A5A]">
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="departments">
          <Card className="border-[#E7ECF2] shadow-sm">
            <CardHeader className="border-b border-[#E7ECF2] bg-[#F8F9FB]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#1E1E1E]">Department</h3>
                <Button size="sm" className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F8F9FB] border-b border-[#E7ECF2]">
                  <tr>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Code</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Display Name</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">DB Name</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Description</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Value Type</th>
                    <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">LookupList Id</th>
                    <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDepartments.map((item, index) => (
                    <tr key={index} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                      <td className="p-4">
                        <span className="px-2 py-1 bg-[#F8F9FB] rounded text-xs font-mono font-medium text-[#1E1E1E]">
                          {item.code}
                        </span>
                      </td>
                      <td className="p-4 text-sm font-medium text-[#1E1E1E]">{item.displayName}</td>
                      <td className="p-4 text-sm text-[#5A5A5A]">{item.dbName}</td>
                      <td className="p-4 text-sm text-[#5A5A5A]">{item.description}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          {item.valueType}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-[#5A5A5A]">{item.lookupListId}</td>
                      <td className="p-4 text-right">
                        <Button size="sm" variant="ghost" className="text-[#5A5A5A]">
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Lookups;
