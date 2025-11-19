import React from 'react';
import { FileText, Download, Eye, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { mockReports } from '../mock/mockData';
import { cn } from '../utils/cn';

const Reports = () => {
  const getCategoryColor = (category) => {
    switch(category) {
      case 'Utilization': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Compliance': return 'bg-green-50 text-green-700 border-green-200';
      case 'Variance': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getFormatIcon = (format) => {
    return format === 'PDF' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700';
  };

  return (
    <div className="p-6">
      <Breadcrumbs items={[{ label: 'Reports' }]} />
      
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#1E1E1E]">Reports</h1>
        <p className="text-[#7A7A7A] mt-1">Generate and download comprehensive reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockReports.map((report) => (
          <Card key={report.id} className="border-[#E7ECF2] shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-[#F8F9FB] flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#1E1E1E]" />
                </div>
                <span className={cn(
                  'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                  getCategoryColor(report.category)
                )}>
                  {report.category}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-[#1E1E1E] mb-2">{report.name}</h3>
              <p className="text-sm text-[#7A7A7A] mb-4">{report.description}</p>
              <div className="flex items-center gap-2 text-xs text-[#7A7A7A] mb-4">
                <Calendar className="w-4 h-4" />
                <span>Last Generated: {report.lastGenerated}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" className="flex-1 bg-[#1E1E1E] hover:bg-[#2E2E2E]">
                  <Eye className="w-4 h-4 mr-2" />
                  Generate
                </Button>
                <Button size="icon" variant="outline" className="border-[#E7ECF2]">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
              <div className="mt-3 pt-3 border-t border-[#E7ECF2]">
                <span className={cn(
                  'text-xs font-medium px-2 py-1 rounded',
                  getFormatIcon(report.format)
                )}>
                  {report.format}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reports;
