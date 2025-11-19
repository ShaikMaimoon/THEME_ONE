import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockProjects, mockTasks } from '../mock/mockData';

const Timesheet = () => {
  const [selectedView, setSelectedView] = useState('week');
  const [currentWeek, setCurrentWeek] = useState('Week 47 (Nov 17-23, 2025)');
  
  const days = ['Mon Nov 17', 'Tue Nov 18', 'Wed Nov 19', 'Thu Nov 20', 'Fri Nov 21', 'Sat Nov 22', 'Sun Nov 23'];
  
  const [entries, setEntries] = useState([
    {
      id: 1,
      project: mockProjects[0],
      task: mockTasks[2],
      hours: [8, 8, 7.5, 8, 8, 0, 0]
    },
    {
      id: 2,
      project: mockProjects[0],
      task: mockTasks[3],
      hours: [0, 0, 0.5, 0, 0, 0, 0]
    },
  ]);

  const calculateTotal = (dayIndex) => {
    return entries.reduce((sum, entry) => sum + (entry.hours[dayIndex] || 0), 0);
  };

  const calculateRowTotal = (entry) => {
    return entry.hours.reduce((sum, h) => sum + h, 0);
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Timesheet' }]} />
      
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1E1E1E]">Timesheet</h1>
          <p className="text-[#7A7A7A] mt-1">Track your time across projects and tasks</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-1 py-1 bg-[#F8F9FB] rounded-lg">
            <Button
              size="sm"
              variant={selectedView === 'week' ? 'default' : 'ghost'}
              className={selectedView === 'week' ? 'bg-white shadow-sm' : ''}
              onClick={() => setSelectedView('week')}
            >
              Week
            </Button>
            <Button
              size="sm"
              variant={selectedView === 'day' ? 'default' : 'ghost'}
              className={selectedView === 'day' ? 'bg-white shadow-sm' : ''}
              onClick={() => setSelectedView('day')}
            >
              Day
            </Button>
          </div>
        </div>
      </div>

      <Card className="border-[#E7ECF2] shadow-sm">
        <CardHeader className="border-b border-[#E7ECF2] bg-[#F8F9FB]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-[#5A5A5A]" />
                <span className="font-semibold text-[#1E1E1E]">{currentWeek}</span>
              </div>
              <Button variant="ghost" size="icon">
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-sm text-[#7A7A7A]">
                <span className="font-medium">User:</span> Mangesh Kulkarni
              </div>
              <Button size="sm" className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                <Plus className="w-4 h-4 mr-2" />
                Add Timesheet
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="bg-[#F8F9FB] sticky top-0">
                <tr>
                  <th className="text-left p-4 border-b border-r border-[#E7ECF2] font-semibold text-sm text-[#1E1E1E] min-w-[200px] sticky left-0 bg-[#F8F9FB] z-10">
                    Project
                  </th>
                  <th className="text-left p-4 border-b border-r border-[#E7ECF2] font-semibold text-sm text-[#1E1E1E] min-w-[200px]">
                    Task
                  </th>
                  {days.map((day, idx) => (
                    <th key={idx} className="text-center p-4 border-b border-r border-[#E7ECF2] font-semibold text-sm text-[#1E1E1E] min-w-[100px]">
                      {day}
                    </th>
                  ))}
                  <th className="text-center p-4 border-b border-[#E7ECF2] font-semibold text-sm text-[#1E1E1E] min-w-[80px]">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry, rowIdx) => (
                  <tr key={entry.id} className="hover:bg-[#F8F9FB] transition-colors">
                    <td className="p-4 border-b border-r border-[#E7ECF2] sticky left-0 bg-white z-10">
                      <div className="text-sm font-medium text-[#1E1E1E]">{entry.project.name}</div>
                      <div className="text-xs text-[#7A7A7A] mt-1">{entry.project.code}</div>
                    </td>
                    <td className="p-4 border-b border-r border-[#E7ECF2]">
                      <div className="text-sm font-medium text-[#1E1E1E]">{entry.task.name}</div>
                      <div className="text-xs text-[#7A7A7A] mt-1">{entry.task.code}</div>
                    </td>
                    {entry.hours.map((hours, dayIdx) => (
                      <td key={dayIdx} className="p-2 border-b border-r border-[#E7ECF2]">
                        <input
                          type="number"
                          step="0.5"
                          min="0"
                          max="24"
                          value={hours || ''}
                          onChange={(e) => {
                            const newEntries = [...entries];
                            newEntries[rowIdx].hours[dayIdx] = parseFloat(e.target.value) || 0;
                            setEntries(newEntries);
                          }}
                          className="w-full h-10 text-center border border-[#E7ECF2] rounded focus:outline-none focus:ring-2 focus:ring-[#1E1E1E] focus:border-transparent text-sm font-medium"
                          placeholder="00:00"
                        />
                      </td>
                    ))}
                    <td className="p-4 border-b border-[#E7ECF2] text-center">
                      <span className="text-sm font-semibold text-[#1E1E1E]">
                        {calculateRowTotal(entry).toFixed(1)}
                      </span>
                    </td>
                  </tr>
                ))}
                <tr className="bg-[#F8F9FB] font-semibold">
                  <td className="p-4 border-b border-r border-[#E7ECF2] text-sm text-[#1E1E1E] sticky left-0 bg-[#F8F9FB] z-10">
                    Total
                  </td>
                  <td className="p-4 border-b border-r border-[#E7ECF2]"></td>
                  {days.map((_, dayIdx) => (
                    <td key={dayIdx} className="p-4 border-b border-r border-[#E7ECF2] text-center text-sm text-[#1E1E1E]">
                      {calculateTotal(dayIdx).toFixed(1)}
                    </td>
                  ))}
                  <td className="p-4 border-b border-[#E7ECF2] text-center text-sm text-[#1E1E1E]">
                    {entries.reduce((sum, entry) => sum + calculateRowTotal(entry), 0).toFixed(1)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-[#F8F9FB] border-t border-[#E7ECF2] flex justify-between items-center">
            <div className="text-sm text-[#7A7A7A]">
              Select or create a project and task to add more entries
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="border-[#E7ECF2]">
                Save Draft
              </Button>
              <Button className="bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                Submit for Approval
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Timesheet;
