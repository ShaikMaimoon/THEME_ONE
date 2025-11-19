import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Eye, Edit, Trash2, Users } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Input } from '../components/ui/input';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockProjects } from '../mock/mockData';
import { useNavigate } from 'react-router-dom';
import { cn } from '../utils/cn';

const Projects = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getHealthColor = (health) => {
    switch(health) {
      case 'Green': return 'bg-green-500';
      case 'Yellow': return 'bg-yellow-500';
      case 'Red': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-green-50 text-green-700 border-green-200';
      case 'On Hold': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Projects' }]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Projects</h1>
          <p className="text-[#7A7A7A] mt-1">Manage and track all your projects</p>
        </div>
        <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A7A7A]" />
              <Input
                placeholder="Search projects by name or code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-[#E7ECF2]"
              />
            </div>
            <div className="flex items-center gap-2">
              {['All', 'Active', 'Completed', 'On Hold'].map(status => (
                <Button
                  key={status}
                  size="sm"
                  variant={statusFilter === status ? 'default' : 'outline'}
                  onClick={() => setStatusFilter(status)}
                  className={cn(
                    statusFilter === status 
                      ? 'bg-[#1E1E1E] hover:bg-[#2E2E2E]' 
                      : 'border-[#E7ECF2]'
                  )}
                >
                  {status}
                </Button>
              ))}
            </div>
            <Button variant="outline" size="icon" className="border-[#E7ECF2]">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="border-[#E7ECF2] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={cn('w-2 h-2 rounded-full', getHealthColor(project.health))}></div>
                    <h3 className="text-lg font-semibold text-[#1E1E1E]">{project.name}</h3>
                    <span className={cn(
                      'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                      getStatusColor(project.status)
                    )}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm text-[#7A7A7A] mb-4">{project.code} • {project.client}</p>
                  
                  <div className="grid grid-cols-6 gap-6 mb-4">
                    <div>
                      <p className="text-xs text-[#7A7A7A] mb-1">Project Manager</p>
                      <p className="text-sm font-medium text-[#1E1E1E]">{project.pm}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#7A7A7A] mb-1">Timeline</p>
                      <p className="text-sm font-medium text-[#1E1E1E]">{project.startDate} → {project.endDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#7A7A7A] mb-1">Budget (hrs)</p>
                      <p className="text-sm font-medium text-[#1E1E1E]">{project.budget}h</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#7A7A7A] mb-1">Actual (hrs)</p>
                      <p className="text-sm font-medium text-[#1E1E1E]">{project.actual}h</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#7A7A7A] mb-1">Variance</p>
                      <p className={cn(
                        'text-sm font-semibold',
                        project.variance > 0 ? 'text-red-600' : 'text-green-600'
                      )}>
                        {project.variance > 0 ? '+' : ''}{project.variance}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#7A7A7A] mb-1">Progress</p>
                      <p className="text-sm font-medium text-[#1E1E1E]">{project.progress}%</p>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-[#F8F9FB] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#1E1E1E] rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-6">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/projects/${project.id}`)}
                    className="border-[#E7ECF2]"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  <Button size="icon" variant="ghost">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Projects;
