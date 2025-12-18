import React, { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select, TextArea } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Drawer } from '../ui/Drawer';
import { StatusChip } from '../ui/StatusChip';
import { Search, Eye, CheckCircle, XCircle, MessageSquare } from 'lucide-react';
import { mockAppeals, Appeal } from '../../data/mockData';

interface AppealsPageProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function AppealsPage({ onShowToast }: AppealsPageProps) {
  const [appeals, setAppeals] = useState<Appeal[]>(mockAppeals);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [selectedAppeal, setSelectedAppeal] = useState<Appeal | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewDecision, setReviewDecision] = useState<'approved' | 'rejected'>('approved');

  const handleReview = (appeal: Appeal, decision: 'approved' | 'rejected') => {
    setSelectedAppeal(appeal);
    setReviewDecision(decision);
    setIsReviewModalOpen(true);
  };

  const submitReview = () => {
    if (!selectedAppeal) return;

    setAppeals(appeals.map(a => 
      a.id === selectedAppeal.id 
        ? { 
            ...a, 
            status: reviewDecision,
            reviewedBy: 'Appeals Committee',
            reviewDate: new Date().toISOString().split('T')[0],
            reviewNotes 
          }
        : a
    ));
    setIsReviewModalOpen(false);
    onShowToast(
      `Appeal ${reviewDecision === 'approved' ? 'approved' : 'rejected'} successfully`,
      reviewDecision === 'approved' ? 'success' : 'info'
    );
    setReviewNotes('');
    setSelectedAppeal(null);
  };

  const filteredAppeals = appeals.filter(appeal => {
    const matchesSearch = 
      appeal.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appeal.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || appeal.status === filterStatus;
    
    return matchesSearch && matchesStatus;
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
                  placeholder="Search appeals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-[var(--gray-300)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--csu-light-green)] w-full"
                />
              </div>
            </div>
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              options={[
                { value: 'all', label: 'All Status' },
                { value: 'pending', label: 'Pending' },
                { value: 'under review', label: 'Under Review' },
                { value: 'approved', label: 'Approved' },
                { value: 'rejected', label: 'Rejected' }
              ]}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAppeals.map((appeal) => (
          <Card key={appeal.id} hover>
            <CardContent>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4>{appeal.ticketNumber}</h4>
                    <p className="text-sm text-[var(--gray-600)]">{appeal.studentName}</p>
                  </div>
                </div>
                <StatusChip status={appeal.status} />
              </div>

              <div className="space-y-3 mb-4">
                <div>
                  <p className="text-sm text-[var(--gray-600)]">Reason</p>
                  <p className="text-sm text-[var(--gray-900)]">{appeal.reason}</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--gray-600)]">Filed Date</p>
                  <p className="text-sm text-[var(--gray-900)]">{appeal.filedDate}</p>
                </div>
                {appeal.reviewDate && (
                  <div>
                    <p className="text-sm text-[var(--gray-600)]">Review Date</p>
                    <p className="text-sm text-[var(--gray-900)]">{appeal.reviewDate}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="flex-1"
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedAppeal(appeal);
                    setIsDrawerOpen(true);
                  }}
                >
                  View
                </Button>
                {(appeal.status === 'pending' || appeal.status === 'under review') && (
                  <>
                    <Button 
                      variant="success" 
                      size="sm"
                      icon={<CheckCircle className="w-4 h-4" />}
                      onClick={() => handleReview(appeal, 'approved')}
                    >
                      Approve
                    </Button>
                    <Button 
                      variant="danger" 
                      size="sm"
                      icon={<XCircle className="w-4 h-4" />}
                      onClick={() => handleReview(appeal, 'rejected')}
                    >
                      Reject
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAppeals.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 text-[var(--gray-300)] mx-auto mb-4" />
              <p className="text-[var(--gray-500)]">No appeals found</p>
            </div>
          </CardContent>
        </Card>
      )}

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Appeal Details"
      >
        {selectedAppeal && (
          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-purple-50 border-l-4 border-purple-600">
              <h4 className="text-purple-900">Appeal for {selectedAppeal.ticketNumber}</h4>
              <StatusChip status={selectedAppeal.status} />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Student</p>
                <p className="text-[var(--gray-900)]">{selectedAppeal.studentName}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Reason</p>
                <p className="text-[var(--gray-900)]">{selectedAppeal.reason}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Supporting Details</p>
                <p className="text-[var(--gray-900)]">{selectedAppeal.supporting}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Filed Date</p>
                <p className="text-[var(--gray-900)]">{selectedAppeal.filedDate}</p>
              </div>

              {selectedAppeal.reviewedBy && (
                <>
                  <div>
                    <p className="text-sm text-[var(--gray-600)] mb-1">Reviewed By</p>
                    <p className="text-[var(--gray-900)]">{selectedAppeal.reviewedBy}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--gray-600)] mb-1">Review Date</p>
                    <p className="text-[var(--gray-900)]">{selectedAppeal.reviewDate}</p>
                  </div>
                  {selectedAppeal.reviewNotes && (
                    <div>
                      <p className="text-sm text-[var(--gray-600)] mb-1">Review Notes</p>
                      <p className="text-[var(--gray-900)]">{selectedAppeal.reviewNotes}</p>
                    </div>
                  )}
                </>
              )}
            </div>

            {(selectedAppeal.status === 'pending' || selectedAppeal.status === 'under review') && (
              <div className="pt-6 border-t border-[var(--gray-200)] space-y-3">
                <Button 
                  variant="success" 
                  className="w-full"
                  icon={<CheckCircle className="w-4 h-4" />}
                  onClick={() => {
                    handleReview(selectedAppeal, 'approved');
                    setIsDrawerOpen(false);
                  }}
                >
                  Approve Appeal
                </Button>
                <Button 
                  variant="danger" 
                  className="w-full"
                  icon={<XCircle className="w-4 h-4" />}
                  onClick={() => {
                    handleReview(selectedAppeal, 'rejected');
                    setIsDrawerOpen(false);
                  }}
                >
                  Reject Appeal
                </Button>
              </div>
            )}
          </div>
        )}
      </Drawer>

      <Modal
        isOpen={isReviewModalOpen}
        onClose={() => {
          setIsReviewModalOpen(false);
          setReviewNotes('');
        }}
        title={`${reviewDecision === 'approved' ? 'Approve' : 'Reject'} Appeal`}
        size="md"
        footer={
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setIsReviewModalOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant={reviewDecision === 'approved' ? 'success' : 'danger'}
              onClick={submitReview}
            >
              Confirm {reviewDecision === 'approved' ? 'Approval' : 'Rejection'}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-[var(--gray-50)]">
            <p className="text-sm text-[var(--gray-700)]">
              You are about to <strong>{reviewDecision}</strong> the appeal for ticket <strong>{selectedAppeal?.ticketNumber}</strong>.
            </p>
          </div>
          <TextArea
            label="Review Notes"
            value={reviewNotes}
            onChange={(e) => setReviewNotes(e.target.value)}
            rows={4}
            placeholder="Enter your review notes and justification..."
            required
          />
        </div>
      </Modal>
    </div>
  );
}
