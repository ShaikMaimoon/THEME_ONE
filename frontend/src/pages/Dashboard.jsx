import React from 'react';
import { TrendingUp, TrendingDown, Users, FolderKanban, CheckSquare, ListTodo, Clock, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockDashboardStats, mockApprovals, mockProjects } from '../mock/mockData';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, change, icon: Icon, trend }) => (
  <Card className="border-[#E7ECF2] shadow-sm">
    <CardContent className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#7A7A7A] mb-1">{title}</p>
          <h3 className="text-3xl font-semibold text-[#1E1E1E]">{value}</h3>
          {change && (
            <div className="flex items-center gap-1 mt-2">
              {trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {change}
              </span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 rounded-lg bg-[#F8F9FB] flex items-center justify-center">
          <Icon className="w-6 h-6 text-[#1E1E1E]" />
        </div>
      </div>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const activeProjects = mockProjects.filter(p => p.status === 'Active');
  const pendingApprovals = mockApprovals.filter(a => a.status === 'Pending');

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Dashboard' }]} />
      
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1E1E1E]">Welcome back, Vijay Kumar</h1>
        <p className="text-[#7A7A7A] mt-1">Here's an overview of your TimeTracker workspace</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Hours"
          value={mockDashboardStats.totalHours}
          change="+8%"
          trend="up"
          icon={Clock}
        />
        <StatCard
          title="Active Projects"
          value={mockDashboardStats.activeProjects}
          change="+0"
          icon={FolderKanban}
        />
        <StatCard
          title="Pending Approvals"
          value={mockDashboardStats.pendingApprovals}
          change="+0"
          icon={CheckSquare}
        />
        <StatCard
          title="Total Tasks"
          value={mockDashboardStats.totalTasks}
          change="+4"
          trend="up"
          icon={ListTodo}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Utilization Chart */}
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardHeader className="border-b border-[#E7ECF2]">
            <CardTitle className="text-lg font-semibold text-[#1E1E1E]">Utilization Overview</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#5A5A5A]">Billable Utilization</span>
                  <span className="text-sm font-semibold text-[#1E1E1E]">{mockDashboardStats.billableUtilization}%</span>
                </div>
                <div className="w-full h-3 bg-[#F8F9FB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full transition-all"
                    style={{ width: `${mockDashboardStats.billableUtilization}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[#5A5A5A]">Project Utilization</span>
                  <span className="text-sm font-semibold text-[#1E1E1E]">{mockDashboardStats.projectUtilization}%</span>
                </div>
                <div className="w-full h-3 bg-[#F8F9FB] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${mockDashboardStats.projectUtilization}%` }}
                  ></div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#E7ECF2] grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-[#7A7A7A] mb-1">Team Size</p>
                  <p className="text-xl font-semibold text-[#1E1E1E]">{mockDashboardStats.teamSize}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7A7A7A] mb-1">Active Clients</p>
                  <p className="text-xl font-semibold text-[#1E1E1E]">{mockDashboardStats.clientsCount}</p>
                </div>
                <div>
                  <p className="text-xs text-[#7A7A7A] mb-1">Avg. Allocation</p>
                  <p className="text-xl font-semibold text-[#1E1E1E]">72%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Project Allocation */}
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardHeader className="border-b border-[#E7ECF2]">
            <CardTitle className="text-lg font-semibold text-[#1E1E1E]">Project Allocation</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {activeProjects.slice(0, 4).map((project) => (
                <div key={project.id}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#5A5A5A] truncate">{project.name}</span>
                    <span className="text-sm font-semibold text-[#1E1E1E] ml-2">{project.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#F8F9FB] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#1E1E1E] rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardHeader className="border-b border-[#E7ECF2]">
            <CardTitle className="text-lg font-semibold text-[#1E1E1E]">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 gap-4">
              <Button 
                onClick={() => navigate('/timesheet')}
                variant="outline" 
                className="h-24 flex-col gap-2 border-[#E7ECF2] hover:bg-[#F8F9FB]"
              >
                <Clock className="w-6 h-6 text-[#1E1E1E]" />
                <span className="text-sm font-medium">Log Time</span>
              </Button>
              <Button 
                onClick={() => navigate('/approvals')}
                variant="outline" 
                className="h-24 flex-col gap-2 border-[#E7ECF2] hover:bg-[#F8F9FB]"
              >
                <CheckSquare className="w-6 h-6 text-[#1E1E1E]" />
                <span className="text-sm font-medium">Approvals</span>
              </Button>
              <Button 
                onClick={() => navigate('/projects')}
                variant="outline" 
                className="h-24 flex-col gap-2 border-[#E7ECF2] hover:bg-[#F8F9FB]"
              >
                <FolderKanban className="w-6 h-6 text-[#1E1E1E]" />
                <span className="text-sm font-medium">Projects</span>
              </Button>
              <Button 
                onClick={() => navigate('/reports')}
                variant="outline" 
                className="h-24 flex-col gap-2 border-[#E7ECF2] hover:bg-[#F8F9FB]"
              >
                <Target className="w-6 h-6 text-[#1E1E1E]" />
                <span className="text-sm font-medium">Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pending Approvals */}
        <Card className="border-[#E7ECF2] shadow-sm">
          <CardHeader className="border-b border-[#E7ECF2]">
            <CardTitle className="text-lg font-semibold text-[#1E1E1E]">Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {pendingApprovals.length === 0 ? (
              <div className="text-center py-8 text-[#7A7A7A]">
                <CheckSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No pending approvals</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingApprovals.map((approval) => (
                  <div key={approval.id} className="flex items-center justify-between p-4 bg-[#F8F9FB] rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#1E1E1E]">{approval.employeeName}</p>
                      <p className="text-xs text-[#7A7A7A] mt-1">{approval.period}</p>
                    </div>
                    <div className="text-right mr-4">
                      <p className="text-sm font-semibold text-[#1E1E1E]">{approval.totalHours}h</p>
                      <p className="text-xs text-[#7A7A7A]">{approval.entries} entries</p>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => navigate('/approvals')}
                      className="bg-[#1E1E1E] hover:bg-[#2E2E2E]"
                    >
                      Review
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
