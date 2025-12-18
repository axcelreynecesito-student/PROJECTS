import { useState } from 'react';
import { Search, FileText, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Select, Textarea } from '../components/ui/Input';
import { Table } from '../components/ui/Table';
import { Drawer } from '../components/ui/Drawer';
import { Card } from '../components/ui/Card';
import { StatusChip } from '../components/ui/StatusChip';
import { Toast } from '../components/ui/Toast';
import { mockAppeals, mockTickets, mockStudents, Appeal } from '../data/mockData';

export function Appeals() {
  const [appeals] = useState<Appeal[]>(mockAppeals);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedAppeal, setSelectedAppeal] = useState<Appeal | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' as const });

  const filteredAppeals = appeals.filter(appeal => {
    const ticket = mockTickets.find(t => t.id === appeal.ticket_id);
    const ticketNumber = ticket?.ticket_number || '';
    const matchesSearch = ticketNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || appeal.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleViewAppeal = (appeal: Appeal) => {
    setSelectedAppeal(appeal);
    setIsDrawerOpen(true);
  };

  const handleApprove = () => {
    setToast({ show: true, message: 'Appeal approved successfully!', type: 'success' });
    setIsDrawerOpen(false);
  };

  const handleReject = () => {
    setToast({ show: true, message: 'Appeal rejected!', type: 'error' });
    setIsDrawerOpen(false);
  };

  const columns = [
    {
      key: 'ticket',
      label: 'Ticket Number',
      render: (appeal: Appeal) => {
        const ticket = mockTickets.find(t => t.id === appeal.ticket_id);
        return ticket?.ticket_number || 'N/A';
      }
    },
    {
      key: 'student',
      label: 'Student',
      render: (appeal: Appeal) => {
        const ticket = mockTickets.find(t => t.id === appeal.ticket_id);
        const student = mockStudents.find(s => s.id === ticket?.student_id);
        return student ? `${student.first_name} ${student.last_name}` : 'N/A';
      }
    },
    { 
      key: 'reason', 
      label: 'Reason',
      render: (appeal: Appeal) => (
        <span className="line-clamp-2">{appeal.reason}</span>
      )
    },
    {
      key: 'created_at',
      label: 'Submitted',
      render: (appeal: Appeal) => new Date(appeal.created_at).toLocaleDateString()
    },
    {
      key: 'status',
      label: 'Status',
      render: (appeal: Appeal) => (
        <StatusChip
          status={appeal.status}
          variant={
            appeal.status === 'Approved' ? 'success' :
            appeal.status === 'Rejected' ? 'error' :
            'warning'
          }
        />
      )
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[#1A1A1A]">Appeals Management</h2>
          <p className="text-sm text-gray-600 mt-1">Review and process ticket appeals</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
            <span className="text-sm text-yellow-800">
              {appeals.filter(a => a.status === 'Pending').length} Pending Appeals
            </span>
          </div>
        </div>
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
            { value: 'Pending', label: 'Pending' },
            { value: 'Approved', label: 'Approved' },
            { value: 'Rejected', label: 'Rejected' },
          ]}
          className="w-48"
        />
      </div>

      {/* Table */}
      <Table columns={columns} data={filteredAppeals} onRowClick={handleViewAppeal} />

      {/* Appeal Review Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Appeal Review"
      >
        {selectedAppeal && (
          <div className="space-y-6">
            {/* Appeal Status */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-[#1A1A1A]">Appeal Status</h4>
                <StatusChip
                  status={selectedAppeal.status}
                  variant={
                    selectedAppeal.status === 'Approved' ? 'success' :
                    selectedAppeal.status === 'Rejected' ? 'error' :
                    'warning'
                  }
                />
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-600">Submitted Date</p>
                  <p className="text-[#1A1A1A]">
                    {new Date(selectedAppeal.created_at).toLocaleString()}
                  </p>
                </div>
                {selectedAppeal.reviewed_by && (
                  <div>
                    <p className="text-xs text-gray-600">Reviewed By</p>
                    <p className="text-[#1A1A1A]">{selectedAppeal.reviewed_by}</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Ticket Information */}
            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Related Ticket</h4>
              {(() => {
                const ticket = mockTickets.find(t => t.id === selectedAppeal.ticket_id);
                const student = mockStudents.find(s => s.id === ticket?.student_id);
                return ticket && student ? (
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-gray-600">Ticket Number</p>
                      <p className="text-[#1A1A1A]">{ticket.ticket_number}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Student</p>
                      <p className="text-[#1A1A1A]">
                        {student.first_name} {student.last_name} ({student.student_number})
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Ticket Status</p>
                      <StatusChip
                        status={ticket.status}
                        variant={
                          ticket.status === 'Settled' ? 'success' :
                          ticket.status === 'Open' ? 'warning' :
                          'default'
                        }
                      />
                    </div>
                  </div>
                ) : <p>Ticket information not found</p>;
              })()}
            </Card>

            {/* Appeal Details */}
            <Card>
              <h4 className="text-[#1A1A1A] mb-4">Appeal Reason</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-[#1A1A1A]">{selectedAppeal.reason}</p>
                </div>
                {selectedAppeal.supporting_document && (
                  <div>
                    <p className="text-xs text-gray-600 mb-2">Supporting Document</p>
                    <div className="flex items-center gap-2 p-3 bg-[#F9F9F9] rounded-lg">
                      <FileText className="w-5 h-5 text-[#0D3B2E]" />
                      <span className="text-sm text-[#1A1A1A]">
                        {selectedAppeal.supporting_document}
                      </span>
                      <Button variant="ghost" size="sm" className="ml-auto">
                        View
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Review Actions */}
            {selectedAppeal.status === 'Pending' && (
              <Card>
                <h4 className="text-[#1A1A1A] mb-4">Review Decision</h4>
                <Textarea
                  label="Review Notes"
                  placeholder="Add notes about your decision..."
                  rows={4}
                />
                <div className="flex gap-3 mt-4">
                  <Button
                    variant="primary"
                    className="flex-1"
                    onClick={handleApprove}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Appeal
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1"
                    onClick={handleReject}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject Appeal
                  </Button>
                </div>
              </Card>
            )}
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
