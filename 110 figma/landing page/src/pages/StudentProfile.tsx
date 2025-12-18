import { ArrowLeft, Mail, User, BookOpen, GraduationCap, QrCode, AlertTriangle, Ticket } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatusChip } from '../components/ui/StatusChip';
import { mockStudents, mockColleges, mockViolations, mockTickets, mockViolationTypes, Student } from '../data/mockData';

interface StudentProfileProps {
  studentId: number;
  onBack: () => void;
}

export function StudentProfile({ studentId, onBack }: StudentProfileProps) {
  const student = mockStudents.find(s => s.id === studentId);
  const college = mockColleges.find(c => c.id === student?.college_id);
  const studentViolations = mockViolations.filter(v => v.student_id === studentId);
  const studentTickets = mockTickets.filter(t => t.student_id === studentId);

  if (!student) {
    return <div>Student not found</div>;
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBack}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Students
      </Button>

      {/* Profile Header */}
      <Card>
        <div className="flex items-start gap-6">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0D3B2E] to-[#73A38D] flex items-center justify-center text-white text-3xl flex-shrink-0">
            {student.first_name.charAt(0)}{student.last_name.charAt(0)}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-[#1A1A1A] mb-1">
                  {student.first_name} {student.last_name}
                </h2>
                <p className="text-gray-600">{student.student_number}</p>
              </div>
              <StatusChip 
                status={student.status} 
                variant={student.status === 'Active' ? 'success' : 'error'} 
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{student.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <BookOpen className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{college?.college_code}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <GraduationCap className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{student.course}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{student.year_level}th Year</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <Button size="sm">Edit Profile</Button>
            <Button variant="secondary" size="sm">
              <QrCode className="w-4 h-4 mr-2" />
              View QR
            </Button>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-2xl text-[#1A1A1A]">{studentViolations.length}</p>
              <p className="text-sm text-gray-600">Total Violations</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl text-[#1A1A1A]">{studentTickets.length}</p>
              <p className="text-sm text-gray-600">Total Tickets</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl text-[#1A1A1A]">
                {studentTickets.filter(t => t.status === 'Settled').length}
              </p>
              <p className="text-sm text-gray-600">Settled Tickets</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Violations & Tickets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Violations */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#1A1A1A]">Recent Violations</h3>
            <Button variant="accent" size="sm">Add Violation</Button>
          </div>
          <div className="space-y-3">
            {studentViolations.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No violations found</p>
            ) : (
              studentViolations.map((violation) => {
                const violationType = mockViolationTypes.find(vt => vt.id === violation.violation_type_id);
                return (
                  <div key={violation.id} className="p-4 bg-[#F9F9F9] rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm text-[#1A1A1A]">{violationType?.name}</p>
                      <StatusChip 
                        status={violationType?.severity_level || 'Minor'} 
                        variant={
                          violationType?.severity_level === 'Critical' ? 'error' :
                          violationType?.severity_level === 'Major' ? 'warning' :
                          'info'
                        }
                      />
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{violation.remarks}</p>
                    <p className="text-xs text-gray-500">{violation.date_of_violation}</p>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Tickets */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#1A1A1A]">Issued Tickets</h3>
            <Button variant="accent" size="sm">Issue Ticket</Button>
          </div>
          <div className="space-y-3">
            {studentTickets.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No tickets found</p>
            ) : (
              studentTickets.map((ticket) => (
                <div key={ticket.id} className="p-4 bg-[#F9F9F9] rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm text-[#1A1A1A]">{ticket.ticket_number}</p>
                    <StatusChip 
                      status={ticket.status} 
                      variant={
                        ticket.status === 'Settled' ? 'success' :
                        ticket.status === 'Open' ? 'warning' :
                        'default'
                      }
                    />
                  </div>
                  <p className="text-xs text-gray-600 mb-1">Issued by: {ticket.issued_by}</p>
                  <p className="text-xs text-gray-500">{new Date(ticket.created_at).toLocaleDateString()}</p>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
