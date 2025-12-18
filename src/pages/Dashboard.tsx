import { Users, Ticket, AlertTriangle, Scale, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { mockStudents, mockTickets, mockViolations, mockAppeals, mockColleges } from '../data/mockData';

export function Dashboard() {
  const totalStudents = mockStudents.length;
  const pendingTickets = mockTickets.filter(t => t.status === 'Open').length;
  const violationsToday = mockViolations.filter(v => v.date_of_violation === '2024-12-05').length;
  const appealsToReview = mockAppeals.filter(a => a.status === 'Pending').length;

  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      icon: Users,
      color: 'bg-blue-500',
      trend: '+12%',
      trending: 'up',
    },
    {
      label: 'Pending Tickets',
      value: pendingTickets,
      icon: Ticket,
      color: 'bg-[#F2C94C]',
      trend: '-5%',
      trending: 'down',
    },
    {
      label: 'Violations Today',
      value: violationsToday,
      icon: AlertTriangle,
      color: 'bg-red-500',
      trend: '+2',
      trending: 'up',
    },
    {
      label: 'Appeals to Review',
      value: appealsToReview,
      icon: Scale,
      color: 'bg-[#73A38D]',
      trend: '0',
      trending: 'neutral',
    },
  ];

  // College distribution
  const collegeDistribution = mockColleges.map(college => ({
    name: college.college_code,
    count: mockStudents.filter(s => s.college_id === college.id).length,
  }));

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <h3 className="text-[#1A1A1A] mb-2">{stat.value}</h3>
                  <div className="flex items-center gap-1">
                    {stat.trending === 'up' ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : stat.trending === 'down' ? (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    ) : null}
                    <span className={`text-xs ${
                      stat.trending === 'up' ? 'text-green-600' : 
                      stat.trending === 'down' ? 'text-red-600' : 
                      'text-gray-600'
                    }`}>
                      {stat.trend}
                    </span>
                  </div>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* College Distribution */}
        <Card>
          <h3 className="text-[#1A1A1A] mb-4">Students by College</h3>
          <div className="space-y-3">
            {collegeDistribution.map((item, index) => {
              const percentage = (item.count / totalStudents) * 100;
              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">{item.name}</span>
                    <span className="text-sm text-[#1A1A1A]">{item.count}</span>
                  </div>
                  <div className="w-full h-2 bg-[#EFEFEF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D3B2E] rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <h3 className="text-[#1A1A1A] mb-4">Recent Tickets</h3>
          <div className="space-y-3">
            {mockTickets.slice(0, 5).map((ticket) => {
              const student = mockStudents.find(s => s.id === ticket.student_id);
              return (
                <div
                  key={ticket.id}
                  className="flex items-center justify-between p-3 bg-[#F9F9F9] rounded-lg"
                >
                  <div className="flex-1">
                    <p className="text-sm text-[#1A1A1A]">{ticket.ticket_number}</p>
                    <p className="text-xs text-gray-600">
                      {student?.first_name} {student?.last_name}
                    </p>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs ${
                    ticket.status === 'Open' 
                      ? 'bg-yellow-100 text-yellow-700' 
                      : ticket.status === 'Settled'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {ticket.status}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-[#1A1A1A] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 bg-[#0D3B2E] text-white rounded-lg hover:bg-[#0a2d23] transition-colors">
            <Users className="w-6 h-6 mx-auto mb-2" />
            <p className="text-sm">Add Student</p>
          </button>
          <button className="p-4 bg-[#0D3B2E] text-white rounded-lg hover:bg-[#0a2d23] transition-colors">
            <Ticket className="w-6 h-6 mx-auto mb-2" />
            <p className="text-sm">Issue Ticket</p>
          </button>
          <button className="p-4 bg-[#0D3B2E] text-white rounded-lg hover:bg-[#0a2d23] transition-colors">
            <AlertTriangle className="w-6 h-6 mx-auto mb-2" />
            <p className="text-sm">Record Violation</p>
          </button>
          <button className="p-4 bg-[#0D3B2E] text-white rounded-lg hover:bg-[#0a2d23] transition-colors">
            <Scale className="w-6 h-6 mx-auto mb-2" />
            <p className="text-sm">Review Appeals</p>
          </button>
        </div>
      </Card>
    </div>
  );
}
