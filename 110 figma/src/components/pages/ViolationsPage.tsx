import React, { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input, Select, TextArea } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Drawer } from '../ui/Drawer';
import { StatusChip } from '../ui/StatusChip';
import { Plus, Search, Eye, Edit, FileText, AlertTriangle } from 'lucide-react';
import { mockViolations, mockStudents, mockViolationTypes, Violation } from '../../data/mockData';

interface ViolationsPageProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
  onNavigate: (tab: string) => void;
}

export function ViolationsPage({ onShowToast, onNavigate }: ViolationsPageProps) {
  const [violations, setViolations] = useState<Violation[]>(mockViolations);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedViolation, setSelectedViolation] = useState<Violation | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  const [formData, setFormData] = useState({
    studentId: '',
    violationTypeId: '',
    description: '',
    location: '',
    dateOccurred: '',
    reportedBy: ''
  });

  const handleAddViolation = () => {
    const student = mockStudents.find(s => s.id === formData.studentId);
    const violationType = mockViolationTypes.find(vt => vt.id === formData.violationTypeId);
    
    if (!student || !violationType) return;

    const newViolation: Violation = {
      id: `v${violations.length + 1}`,
      studentId: formData.studentId,
      studentName: `${student.firstName} ${student.lastName}`,
      violationTypeId: formData.violationTypeId,
      violationType: violationType.name,
      category: violationType.category,
      description: formData.description,
      location: formData.location,
      dateOccurred: formData.dateOccurred,
      reportedBy: formData.reportedBy,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setViolations([...violations, newViolation]);
    setIsAddModalOpen(false);
    onShowToast('Violation reported successfully!', 'success');
    resetForm();
  };

  const handleConfirmViolation = (violation: Violation) => {
    setViolations(violations.map(v => 
      v.id === violation.id ? { ...v, status: 'confirmed' } : v
    ));
    onShowToast('Violation confirmed. You can now issue a ticket.', 'success');
  };

  const handleIssueTicket = (violation: Violation) => {
    onShowToast('Redirecting to create ticket...', 'info');
    // In real app, would navigate to tickets with pre-filled data
    setTimeout(() => onNavigate('tickets'), 1000);
  };

  const resetForm = () => {
    setFormData({
      studentId: '',
      violationTypeId: '',
      description: '',
      location: '',
      dateOccurred: '',
      reportedBy: ''
    });
  };

  const filteredViolations = violations.filter(violation => {
    const matchesSearch = 
      violation.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      violation.violationType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || violation.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || violation.category === filterCategory;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <Card>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--gray-400)]" />
                <input
                  type="text"
                  placeholder="Search violations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-[var(--gray-300)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--csu-light-green)] w-full"
                />
              </div>
            </div>
            <Select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'minor', label: 'Minor' },
                { value: 'major', label: 'Major' },
                { value: 'grave', label: 'Grave' }
              ]}
            />
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'pending', label: 'Pending' },
                { value: 'confirmed', label: 'Confirmed' },
                { value: 'dismissed', label: 'Dismissed' },
                { value: 'appealed', label: 'Appealed' }
              ]}
            />
            <Button icon={<Plus className="w-5 h-5" />} onClick={() => setIsAddModalOpen(true)}>
              Report Violation
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[var(--gray-50)] border-b border-[var(--gray-200)]">
                <tr>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Student</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Violation Type</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Category</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Date</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Location</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Reported By</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Status</th>
                  <th className="px-6 py-3 text-left text-xs uppercase tracking-wider text-[var(--gray-700)]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--gray-200)]">
                {filteredViolations.map((violation) => (
                  <tr key={violation.id} className="hover:bg-[var(--gray-50)] transition-colors">
                    <td className="px-6 py-4 text-sm text-[var(--gray-900)]">{violation.studentName}</td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{violation.violationType}</td>
                    <td className="px-6 py-4">
                      <StatusChip status={violation.category} variant="severity" />
                    </td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{violation.dateOccurred}</td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{violation.location}</td>
                    <td className="px-6 py-4 text-sm text-[var(--gray-700)]">{violation.reportedBy}</td>
                    <td className="px-6 py-4">
                      <StatusChip status={violation.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedViolation(violation);
                            setIsDrawerOpen(true);
                          }}
                          className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4 text-[var(--csu-deep-green)]" />
                        </button>
                        {violation.status === 'pending' && (
                          <button
                            onClick={() => handleConfirmViolation(violation)}
                            className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                            title="Confirm"
                          >
                            <Edit className="w-4 h-4 text-green-600" />
                          </button>
                        )}
                        {violation.status === 'confirmed' && (
                          <button
                            onClick={() => handleIssueTicket(violation)}
                            className="p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors"
                            title="Issue Ticket"
                          >
                            <FileText className="w-4 h-4 text-purple-600" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          resetForm();
        }}
        title="Report New Violation"
        size="lg"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddViolation}>Report Violation</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Select
            label="Student"
            value={formData.studentId}
            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            options={[
              { value: '', label: 'Select Student' },
              ...mockStudents.map(s => ({ 
                value: s.id, 
                label: `${s.studentNumber} - ${s.firstName} ${s.lastName}` 
              }))
            ]}
            required
          />
          <Select
            label="Violation Type"
            value={formData.violationTypeId}
            onChange={(e) => setFormData({ ...formData, violationTypeId: e.target.value })}
            options={[
              { value: '', label: 'Select Violation Type' },
              ...mockViolationTypes.map(vt => ({ 
                value: vt.id, 
                label: `${vt.code} - ${vt.name}` 
              }))
            ]}
            required
          />
          <TextArea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
            required
          />
          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
          />
          <Input
            label="Date Occurred"
            type="date"
            value={formData.dateOccurred}
            onChange={(e) => setFormData({ ...formData, dateOccurred: e.target.value })}
            required
          />
          <Input
            label="Reported By"
            value={formData.reportedBy}
            onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
            required
          />
        </div>
      </Modal>

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Violation Details"
      >
        {selectedViolation && (
          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-[var(--gray-50)] border-l-4 border-[var(--csu-deep-green)]">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className={`w-5 h-5 ${
                  selectedViolation.category === 'minor' ? 'text-blue-600' :
                  selectedViolation.category === 'major' ? 'text-orange-600' : 'text-red-600'
                }`} />
                <h4>{selectedViolation.violationType}</h4>
              </div>
              <StatusChip status={selectedViolation.category} variant="severity" />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Student</p>
                <p className="text-[var(--gray-900)]">{selectedViolation.studentName}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Description</p>
                <p className="text-[var(--gray-900)]">{selectedViolation.description}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Location</p>
                <p className="text-[var(--gray-900)]">{selectedViolation.location}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Date Occurred</p>
                <p className="text-[var(--gray-900)]">{selectedViolation.dateOccurred}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Reported By</p>
                <p className="text-[var(--gray-900)]">{selectedViolation.reportedBy}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Status</p>
                <StatusChip status={selectedViolation.status} />
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--gray-200)] space-y-3">
              {selectedViolation.status === 'pending' && (
                <Button 
                  variant="success" 
                  className="w-full"
                  onClick={() => {
                    handleConfirmViolation(selectedViolation);
                    setIsDrawerOpen(false);
                  }}
                >
                  Confirm Violation
                </Button>
              )}
              {selectedViolation.status === 'confirmed' && (
                <Button 
                  variant="primary" 
                  className="w-full"
                  icon={<FileText className="w-4 h-4" />}
                  onClick={() => {
                    handleIssueTicket(selectedViolation);
                    setIsDrawerOpen(false);
                  }}
                >
                  Issue Ticket
                </Button>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
