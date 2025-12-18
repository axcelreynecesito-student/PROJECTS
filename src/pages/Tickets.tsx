import { useState } from 'react';
import { Plus, Search, Eye } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input, Select, Textarea } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Modal } from '../components/ui/Modal';
import { Drawer } from '../components/ui/Drawer';
import { StatusChip } from '../components/ui/StatusChip';
import { Card } from '../components/ui/Card';
import { Toast } from '../components/ui/Toast';
import { mockTickets, mockStudents, mockViolations, mockViolationTypes, Ticket } from '../data/mockData';

export function Tickets() {
  const [tickets] = useState<Ticket[]>(mockTickets);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.ticket_number.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleIssueTicket = () => {
    setToast({ show: true, message: 'Ticket issued successfully!', type: 'success' });
    setIsAddModalOpen(false);
  };

  const handleViewTicket = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsDrawerOpen(true);
  };

  const handleUpdateStatus = (newStatus: string) => {
    setToast({ show: true, message: `Ticket status updated to ${newStatus}!`, type: 'success' });
    setIsDrawerOpen(false);
  };

  const columns = [
    { key: 'ticket_number', label: 'Ticket Number' },
    {
      key: 'student',
      label: 'Student',
      render: (ticket: Ticket) => {
        const student = mockStudents.find(s => s.id === ticket.student_id);
        return student ? `${student.first_name} ${student.last_name}` : 'N/A';
      }
    },
    {
      key: 'violation',
      label: 'Violation',
      render: (ticket: Ticket) => {
        const violation = mockViolations.find(v => v.id === ticket.violation_id);
        const violationType = mockViolationTypes.find(vt => vt.id === violation?.violation_type_id);
        return violationType?.name || 'N/A';
      }
    },
    { key: 'issued_by', label: 'Issued By' },
    {
      key: 'created_at',
      label: 'Date Issued',
      render: (ticket: Ticket) => new Date(ticket.created_at).toLocaleDateString()
    },
    {
      key: 'status',
      label: 'Status',
      render: (ticket: Ticket) => (
        <StatusChip
          status={ticket.status}
          variant={
            ticket.status === 'Settled' ? 'success' :
            ticket.status === 'Open' ? 'warning' :
            'default'
          }
        />
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (ticket: Ticket) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleViewTicket(ticket);
          }}
          className="text-[#0D3B2E] hover:underline flex items-center gap-1"
        >
          <Eye className="w-4 h-4" />
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1A1A1A]">Tickets Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage violation tickets and their status</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Issue Ticket
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by ticket number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#73A38D]"
          />
        </div>
        <Select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'Open', label: 'Open' },
            { value: 'Settled', label: 'Settled' },
            { value: 'Cancelled', label: 'Cancelled' },
          ]}
          className="w-48"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredTickets} onRowClick={handleViewTicket} />

      {/* Issue Ticket Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Issue New Ticket"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleIssueTicket}>
              Issue Ticket
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Select
            label="Student"
            options={[
              { value: '', label: 'Select Student' },
              ...mockStudents.map(s => ({
                value: s.id.toString(),
                label: `${s.student_number} - ${s.first_name} ${s.last_name}`
              }))
            ]}
            required
          />
          <Select
            label="Violation"
            options={[
              { value: '', label: 'Select Violation' },
              ...mockViolations.map(v => {
                const type = mockViolationTypes.find(vt => vt.id === v.violation_type_id);
                return {
                  value: v.id.toString(),
                  label: `${type?.name} - ${v.date_of_violation}`
                };
              })
            ]}
            required
          />
          <Input
            label="Ticket Number"
            placeholder="Auto-generated"
            disabled
            value="TKT-2024-XXX"
          />
          <Textarea
            label="Additional Notes"
            placeholder="Enter any additional notes..."
            rows={4}
          />
        </div>
      </Modal>

      {/* Ticket Details Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Ticket Details"
      >
        {selectedTicket && (
          <div className="space-y-6">
            {/* Ticket Info Card */}
            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Ticket Information</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Ticket Number</p>
                  <p className="text-[#1A1A1A]">{selectedTicket.ticket_number}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Status</p>
                  <StatusChip
                    status={selectedTicket.status}
                    variant={
                      selectedTicket.status === 'Settled' ? 'success' :
                      selectedTicket.status === 'Open' ? 'warning' :
                      'default'
                    }
                  />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Issued By</p>
                  <p className="text-[#1A1A1A]">{selectedTicket.issued_by}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Date Issued</p>
                  <p className="text-[#1A1A1A]">
                    {new Date(selectedTicket.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
            </Card>

            {/* Student Info */}
            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Student Information</h4>
              {(() => {
                const student = mockStudents.find(s => s.id === selectedTicket.student_id);
                return student ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Name</p>
                      <p className="text-[#1A1A1A]">{student.first_name} {student.last_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Student Number</p>
                      <p className="text-[#1A1A1A]">{student.student_number}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Course</p>
                      <p className="text-[#1A1A1A]">{student.course}</p>
                    </div>
                  </div>
                ) : <p>Student not found</p>;
              })()}
            </Card>

            {/* Violation Info */}
            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Violation Details</h4>
              {(() => {
                const violation = mockViolations.find(v => v.id === selectedTicket.violation_id);
                const violationType = mockViolationTypes.find(vt => vt.id === violation?.violation_type_id);
                return violation && violationType ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Violation Type</p>
                      <p className="text-[#1A1A1A]">{violationType.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Severity</p>
                      <StatusChip
                        status={violationType.severity_level}
                        variant={
                          violationType.severity_level === 'Critical' ? 'error' :
                          violationType.severity_level === 'Major' ? 'warning' :
                          'info'
                        }
                      />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Date of Violation</p>
                      <p className="text-[#1A1A1A]">{violation.date_of_violation}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Remarks</p>
                      <p className="text-[#1A1A1A]">{violation.remarks}</p>
                    </div>
                  </div>
                ) : <p>Violation details not found</p>;
              })()}
            </Card>

            {/* Actions */}
            <div className="space-y-3">
              <h4 className="text-[#1A1A1A]">Update Status</h4>
              <div className="flex flex-col gap-2">
                {selectedTicket.status !== 'Settled' && (
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => handleUpdateStatus('Settled')}
                  >
                    Mark as Settled
                  </Button>
                )}
                {selectedTicket.status === 'Open' && (
                  <Button
                    variant="danger"
                    className="w-full"
                    onClick={() => handleUpdateStatus('Cancelled')}
                  >
                    Cancel Ticket
                  </Button>
                )}
                <Button variant="secondary" className="w-full">
                  View Appeal History
                </Button>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
      />
    </div>
  );
}
