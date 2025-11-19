import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockApprovals } from '../mock/mockData';
import { cn } from '../utils/cn';

const Approvals = () => {
  const [filter, setFilter] = useState('All');

  const filteredApprovals = filter === 'All' 
    ? mockApprovals 
    : mockApprovals.filter(a => a.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Approved': return 'bg-green-50 text-green-700 border-green-200';
      case 'Rejected': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Approvals' }]} />
      
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1E1E1E]">Timesheet Approvals</h1>
        <p className="text-[#7A7A7A] mt-1">Review and approve team member timesheets</p>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
              <Button
                key={status}
                size="sm"
                variant={filter === status ? 'default' : 'outline'}
                onClick={() => setFilter(status)}
                className={cn(
                  filter === status 
                    ? 'bg-[#1E1E1E] hover:bg-[#2E2E2E]' 
                    : 'border-[#E7ECF2]'
                )}
              >
                {status}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredApprovals.map((approval) => (
          <Card key={approval.id} className="border-[#E7ECF2] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-[#1E1E1E] flex items-center justify-center text-white font-semibold">
                    {approval.employeeName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-[#1E1E1E]">{approval.employeeName}</h3>
                      <span className={cn(
                        'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                        getStatusColor(approval.status)
                      )}>
                        {approval.status}
                      </span>
                    </div>
                    <p className="text-sm text-[#7A7A7A] mb-4">
                      {approval.period} • Submitted {approval.submittedDate}
                      {approval.approvedDate && ` • Approved ${approval.approvedDate}`}
                    </p>
                    <div className="grid grid-cols-4 gap-6">
                      <div>
                        <p className="text-xs text-[#7A7A7A] mb-1">Total Hours</p>
                        <p className="text-lg font-semibold text-[#1E1E1E]">{approval.totalHours}h</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#7A7A7A] mb-1">Billable Hours</p>
                        <p className="text-lg font-semibold text-[#1E1E1E]">{approval.billableHours}h</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#7A7A7A] mb-1">Projects</p>
                        <p className="text-lg font-semibold text-[#1E1E1E]">{approval.projectsCount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#7A7A7A] mb-1">Entries</p>
                        <p className="text-lg font-semibold text-[#1E1E1E]">{approval.entries}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-6">
                  {approval.status === 'Pending' && (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-[#E7ECF2]"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-red-200 text-red-700 hover:bg-red-50"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                      <Button
                        size="sm"
                        className="bg-[#1E1E1E] hover:bg-[#2E2E2E]"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                    </>
                  )}
                  {approval.status === 'Approved' && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-[#E7ECF2]"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Approvals;
