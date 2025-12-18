import React from 'react';
import { Card, CardContent } from './ui/Card';
import { 
  Users, 
  GraduationCap, 
  AlertTriangle, 
  FileText, 
  TrendingUp, 
  TrendingDown,
  Building2,
  MessageSquare
} from 'lucide-react';
import { 
  mockStudents, 
  mockViolations, 
  mockTickets, 
  mockAppeals, 
  mockColleges,
  mockUsers
} from '../data/mockData';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const stats = [
    {
      title: 'Total Students',
      value: mockStudents.length.toString(),
      change: '+12%',
      trend: 'up',
      icon: GraduationCap,
      color: 'blue',
      onClick: () => onNavigate('students')
    },
    {
      title: 'Active Violations',
      value: mockViolations.filter(v => v.status === 'pending' || v.status === 'confirmed').length.toString(),
      change: '-5%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'orange',
      onClick: () => onNavigate('violations')
    },
    {
      title: 'Issued Tickets',
      value: mockTickets.length.toString(),
      change: '+8%',
      trend: 'up',
      icon: FileText,
      color: 'purple',
      onClick: () => onNavigate('tickets')
    },
    {
      title: 'Pending Appeals',
      value: mockAppeals.filter(a => a.status === 'pending' || a.status === 'under review').length.toString(),
      change: '+3%',
      trend: 'up',
      icon: MessageSquare,
      color: 'green',
      onClick: () => onNavigate('appeals')
    }
  ];

  const recentViolations = mockViolations.slice(0, 5);
  const recentTickets = mockTickets.slice(0, 4);

  const violationsByCategory = {
    minor: mockViolations.filter(v => v.category === 'minor').length,
    major: mockViolations.filter(v => v.category === 'major').length,
    grave: mockViolations.filter(v => v.category === 'grave').length
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5 sm:space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const TrendIcon = stat.trend === 'up' ? TrendingUp : TrendingDown;
          
          return (
            <Card 
              key={stat.title} 
              hover 
              onClick={stat.onClick}
              className="cursor-pointer"
            >
              <CardContent>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-[var(--gray-600)] text-sm sm:text-base">{stat.title}</p>
                    <h2 className="mt-2 text-[var(--csu-deep-green)] text-xl sm:text-2xl">{stat.value}</h2>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendIcon className={`w-3 h-3 sm:w-4 sm:h-4 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-xs sm:text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.change}
                      </span>
                      <span className="text-xs sm:text-sm text-[var(--gray-500)] ml-1">vs last month</span>
                    </div>
                  </div>
                  
                  <div className={`p-2 sm:p-3 rounded-xl ${
                    stat.color === 'blue' ? 'bg-blue-100' :
                    stat.color === 'orange' ? 'bg-orange-100' :
                    stat.color === 'purple' ? 'bg-purple-100' :
                    'bg-green-100'
                  }`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      stat.color === 'blue' ? 'text-blue-600' :
                      stat.color === 'orange' ? 'text-orange-600' :
                      stat.color === 'purple' ? 'text-purple-600' :
                      'text-green-600'
                    }`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Violations by Category */}
        <Card>
          <CardContent>
            <h3 className="mb-4">Violations by Category</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--gray-700)]">Minor</span>
                  <span className="text-sm text-[var(--csu-deep-green)]">{violationsByCategory.minor}</span>
                </div>
                <div className="w-full bg-[var(--gray-200)] rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(violationsByCategory.minor / mockViolations.length) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--gray-700)]">Major</span>
                  <span className="text-sm text-[var(--csu-deep-green)]">{violationsByCategory.major}</span>
                </div>
                <div className="w-full bg-[var(--gray-200)] rounded-full h-2">
                  <div 
                    className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(violationsByCategory.major / mockViolations.length) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-[var(--gray-700)]">Grave</span>
                  <span className="text-sm text-[var(--csu-deep-green)]">{violationsByCategory.grave}</span>
                </div>
                <div className="w-full bg-[var(--gray-200)] rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(violationsByCategory.grave / mockViolations.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* College Overview */}
        <Card>
          <CardContent>
            <h3 className="mb-4">College Overview</h3>
            <div className="space-y-3">
              {mockColleges.slice(0, 5).map((college) => (
                <div key={college.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[var(--csu-light-green)] bg-opacity-20 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-[var(--csu-deep-green)]" />
                    </div>
                    <span className="text-sm text-[var(--gray-700)]">{college.code}</span>
                  </div>
                  <span className="text-sm text-[var(--csu-deep-green)]">{college.studentCount}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Users */}
        <Card>
          <CardContent>
            <h3 className="mb-4">System Users</h3>
            <div className="space-y-3">
              {mockUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--csu-gold)] flex items-center justify-center">
                      <Users className="w-4 h-4 text-[var(--csu-deep-green)]" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--gray-900)]">{user.name}</p>
                      <p className="text-xs text-[var(--gray-500)]">{user.role}</p>
                    </div>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Violations */}
        <Card>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <h3>Recent Violations</h3>
              <button 
                onClick={() => onNavigate('violations')}
                className="text-sm text-[var(--csu-light-green)] hover:text-[var(--csu-deep-green)]"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recentViolations.map((violation) => (
                <div key={violation.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[var(--gray-50)] transition-colors">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    violation.category === 'minor' ? 'bg-blue-100' :
                    violation.category === 'major' ? 'bg-orange-100' : 'bg-red-100'
                  }`}>
                    <AlertTriangle className={`w-5 h-5 ${
                      violation.category === 'minor' ? 'text-blue-600' :
                      violation.category === 'major' ? 'text-orange-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--gray-900)]">{violation.studentName}</p>
                    <p className="text-sm text-[var(--gray-600)] truncate">{violation.violationType}</p>
                    <p className="text-xs text-[var(--gray-500)] mt-1">{violation.dateOccurred}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    violation.category === 'minor' ? 'bg-blue-100 text-blue-800' :
                    violation.category === 'major' ? 'bg-orange-100 text-orange-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {violation.category}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <h3>Recent Tickets</h3>
              <button 
                onClick={() => onNavigate('tickets')}
                className="text-sm text-[var(--csu-light-green)] hover:text-[var(--csu-deep-green)]"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {recentTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[var(--gray-50)] transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[var(--gray-900)]">{ticket.ticketNumber}</p>
                    <p className="text-sm text-[var(--gray-600)] truncate">{ticket.studentName}</p>
                    <p className="text-xs text-[var(--gray-500)] mt-1">Due: {ticket.dueDate}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    ticket.status === 'completed' ? 'bg-green-100 text-green-800' :
                    ticket.status === 'acknowledged' ? 'bg-blue-100 text-blue-800' :
                    ticket.status === 'overdue' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {ticket.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
