import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, MoreVertical, List, LayoutGrid, Eye, Edit, Trash2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockProjects, mockProjectMembers, mockTasks } from '../mock/mockData';
import { cn } from '../utils/cn';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [taskView, setTaskView] = useState('table');
  
  const project = mockProjects.find(p => p.id === id);
  const members = mockProjectMembers.filter(m => m.projectId === id);
  const tasks = mockTasks.filter(t => t.projectId === id);

  if (!project) {
    return <div className="p-6">Project not found</div>;
  }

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
      case 'Done': return 'bg-green-50 text-green-700 border-green-200';
      case 'In Progress': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Blocked': return 'bg-red-50 text-red-700 border-red-200';
      case 'New': return 'bg-gray-50 text-gray-700 border-gray-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Critical': return 'text-red-600';
      case 'High': return 'text-orange-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[
        { label: 'Projects', href: '/projects' },
        { label: project.name }
      ]} />
      
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/projects')}
          className="mb-4 -ml-2"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
        
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className={cn('w-3 h-3 rounded-full', getHealthColor(project.health))}></div>
              <h1 className="text-2xl font-semibold text-[#1E1E1E]">{project.name}</h1>
            </div>
            <p className="text-[#7A7A7A]">{project.code} • {project.client}</p>
          </div>
          <Button variant="outline" className="border-[#E7ECF2]">
            <Edit className="w-4 h-4 mr-2" />
            Edit Project
          </Button>
        </div>
      </div>

      {/* Project Stats */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-[#7A7A7A] mb-1">Status</p>
            <p className="text-sm font-semibold text-[#1E1E1E]">{project.status}</p>
          </CardContent>
        </Card>
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-[#7A7A7A] mb-1">Budget</p>
            <p className="text-sm font-semibold text-[#1E1E1E]">{project.budget}h</p>
          </CardContent>
        </Card>
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-[#7A7A7A] mb-1">Actual</p>
            <p className="text-sm font-semibold text-[#1E1E1E]">{project.actual}h</p>
          </CardContent>
        </Card>
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-[#7A7A7A] mb-1">Remaining</p>
            <p className="text-sm font-semibold text-[#1E1E1E]">{project.remaining}h</p>
          </CardContent>
        </Card>
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-[#7A7A7A] mb-1">Variance</p>
            <p className={cn(
              'text-sm font-semibold',
              project.variance > 0 ? 'text-red-600' : 'text-green-600'
            )}>
              {project.variance > 0 ? '+' : ''}{project.variance}%
            </p>
          </CardContent>
        </Card>
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardContent className="p-4">
            <p className="text-xs text-[#7A7A7A] mb-1">Progress</p>
            <p className="text-sm font-semibold text-[#1E1E1E]">{project.progress}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Members and Tasks */}
      <Tabs defaultValue="members" className="space-y-6">
        <TabsList className="bg-white border-b border-[#E7ECF2] w-full justify-start rounded-none h-auto p-0">
          <TabsTrigger 
            value="members" 
            className="data-[state=active]:border-b-2 data-[state=active]:border-[#1E1E1E] rounded-none px-6 py-3"
          >
            Members ({members.length})
          </TabsTrigger>
          <TabsTrigger 
            value="tasks"
            className="data-[state=active]:border-b-2 data-[state=active]:border-[#1E1E1E] rounded-none px-6 py-3"
          >
            Tasks ({tasks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="mt-6">
          <Card className="border-[#E7ECF2] shadow-sm">
            <CardHeader className="border-b border-[#E7ECF2] bg-[#F8F9FB]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#1E1E1E]">Project Members</h3>
                <Button size="sm" className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Member
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F8F9FB] border-b border-[#E7ECF2]">
                    <tr>
                      <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Name</th>
                      <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Role</th>
                      <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Allocation</th>
                      <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Start Date</th>
                      <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Status</th>
                      <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Billable</th>
                      <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member) => (
                      <tr key={member.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#1E1E1E] flex items-center justify-center text-white text-xs font-semibold">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className="text-sm font-medium text-[#1E1E1E]">{member.name}</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-[#5A5A5A]">{member.role}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-2 bg-[#F8F9FB] rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-[#1E1E1E] rounded-full"
                                style={{ width: `${member.allocation}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-[#1E1E1E]">{member.allocation}%</span>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-[#5A5A5A]">{member.startDate}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                            {member.status}
                          </span>
                        </td>
                        <td className="p-4">
                          {member.billable ? (
                            <span className="text-sm text-green-600 font-medium">Yes</span>
                          ) : (
                            <span className="text-sm text-[#7A7A7A]">No</span>
                          )}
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
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="mt-6">
          <Card className="border-[#E7ECF2] shadow-sm">
            <CardHeader className="border-b border-[#E7ECF2] bg-[#F8F9FB]">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[#1E1E1E]">Tasks</h3>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-[#E7ECF2]">
                    <Button
                      size="icon"
                      variant={taskView === 'table' ? 'default' : 'ghost'}
                      onClick={() => setTaskView('table')}
                      className={cn(
                        'h-8 w-8',
                        taskView === 'table' ? 'bg-[#1E1E1E] hover:bg-[#2E2E2E]' : ''
                      )}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant={taskView === 'list' ? 'default' : 'ghost'}
                      onClick={() => setTaskView('list')}
                      className={cn(
                        'h-8 w-8',
                        taskView === 'list' ? 'bg-[#1E1E1E] hover:bg-[#2E2E2E]' : ''
                      )}
                    >
                      <LayoutGrid className="w-4 h-4" />
                    </Button>
                  </div>
                  <Button size="sm" className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Task
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {taskView === 'table' ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#F8F9FB] border-b border-[#E7ECF2]">
                      <tr>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Code</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Task Name</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Assignee</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Status</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Priority</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Est. Hours</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Actual Hours</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Progress</th>
                        <th className="text-left p-4 font-semibold text-sm text-[#1E1E1E]">Due Date</th>
                        <th className="text-right p-4 font-semibold text-sm text-[#1E1E1E]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tasks.map((task) => (
                        <tr key={task.id} className="border-b border-[#E7ECF2] hover:bg-[#F8F9FB] transition-colors">
                          <td className="p-4 text-sm font-medium text-[#5A5A5A]">{task.code}</td>
                          <td className="p-4">
                            <div className="text-sm font-medium text-[#1E1E1E]">{task.name}</div>
                            {task.phase && (
                              <div className="text-xs text-[#7A7A7A] mt-1">{task.phase}</div>
                            )}
                          </td>
                          <td className="p-4 text-sm text-[#5A5A5A]">{task.assignee}</td>
                          <td className="p-4">
                            <span className={cn(
                              'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                              getStatusColor(task.status)
                            )}>
                              {task.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={cn('text-sm font-medium', getPriorityColor(task.priority))}>
                              {task.priority}
                            </span>
                          </td>
                          <td className="p-4 text-sm text-[#5A5A5A]">{task.estimated}h</td>
                          <td className="p-4 text-sm font-medium text-[#1E1E1E]">{task.actual}h</td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-2 bg-[#F8F9FB] rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-[#1E1E1E] rounded-full"
                                  style={{ width: `${task.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-xs font-medium text-[#5A5A5A]">{task.progress}%</span>
                            </div>
                          </td>
                          <td className="p-4 text-sm text-[#5A5A5A]">{task.dueDate}</td>
                          <td className="p-4 text-right">
                            <Button size="icon" variant="ghost">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tasks.map((task) => (
                    <Card key={task.id} className="border-[#E7ECF2] shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <span className="text-xs font-medium text-[#7A7A7A]">{task.code}</span>
                          <span className={cn(
                            'px-2 py-0.5 rounded-full text-xs font-medium border',
                            getStatusColor(task.status)
                          )}>
                            {task.status}
                          </span>
                        </div>
                        <h4 className="text-sm font-semibold text-[#1E1E1E] mb-2">{task.name}</h4>
                        <div className="space-y-2 text-xs text-[#7A7A7A]">
                          <div className="flex justify-between">
                            <span>Assignee:</span>
                            <span className="font-medium text-[#1E1E1E]">{task.assignee}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Priority:</span>
                            <span className={cn('font-medium', getPriorityColor(task.priority))}>{task.priority}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Hours:</span>
                            <span className="font-medium text-[#1E1E1E]">{task.actual}/{task.estimated}h</span>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-[#7A7A7A]">Progress</span>
                            <span className="font-medium text-[#1E1E1E]">{task.progress}%</span>
                          </div>
                          <div className="w-full h-2 bg-[#F8F9FB] rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-[#1E1E1E] rounded-full"
                              style={{ width: `${task.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjectDetail;
