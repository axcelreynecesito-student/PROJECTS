import React, { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/Input';
import { Drawer } from '../ui/Drawer';
import { StatusChip } from '../ui/StatusChip';
import { Search, Eye, FileText, CheckCircle } from 'lucide-react';
import { mockTickets, Ticket } from '../../data/mockData';

interface TicketsPageProps {
  onShowToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function TicketsPage({ onShowToast }: TicketsPageProps) {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleAcknowledge = (ticket: Ticket) => {
    setTickets(tickets.map(t => 
      t.id === ticket.id ? { ...t, status: 'acknowledged' } : t
    ));
    onShowToast('Ticket acknowledged by student', 'success');
  };

  const handleComplete = (ticket: Ticket) => {
    setTickets(tickets.map(t => 
      t.id === ticket.id ? { ...t, status: 'completed' } : t
    ));
    onShowToast('Ticket marked as completed', 'success');
  };

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = 
      ticket.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.studentName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    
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
                  placeholder="Search tickets..."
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
                { value: 'issued', label: 'Issued' },
                { value: 'acknowledged', label: 'Acknowledged' },
                { value: 'completed', label: 'Completed' },
                { value: 'overdue', label: 'Overdue' }
              ]}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTickets.map((ticket) => (
          <Card key={ticket.id} hover>
            <CardContent>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    ticket.category === 'minor' ? 'bg-blue-100' :
                    ticket.category === 'major' ? 'bg-orange-100' : 'bg-red-100'
                  }`}>
                    <FileText className={`w-6 h-6 ${
                      ticket.category === 'minor' ? 'text-blue-600' :
                      ticket.category === 'major' ? 'text-orange-600' : 'text-red-600'
                    }`} />
                  </div>
                  <div>
                    <h4>{ticket.ticketNumber}</h4>
                    <p className="text-sm text-[var(--gray-600)]">{ticket.studentName}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div>
                  <p className="text-sm text-[var(--gray-600)]">Violation</p>
                  <p className="text-sm text-[var(--gray-900)]">{ticket.violationType}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--gray-600)]">Due Date</p>
                    <p className="text-sm text-[var(--gray-900)]">{ticket.dueDate}</p>
                  </div>
                  <StatusChip status={ticket.status} />
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  icon={<Eye className="w-4 h-4" />}
                  onClick={() => {
                    setSelectedTicket(ticket);
                    setIsDrawerOpen(true);
                  }}
                >
                  View
                </Button>
                {ticket.status === 'issued' && (
                  <Button 
                    variant="success" 
                    size="sm"
                    icon={<CheckCircle className="w-4 h-4" />}
                    onClick={() => handleAcknowledge(ticket)}
                  >
                    Acknowledge
                  </Button>
                )}
                {ticket.status === 'acknowledged' && (
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => handleComplete(ticket)}
                  >
                    Complete
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-[var(--gray-300)] mx-auto mb-4" />
              <p className="text-[var(--gray-500)]">No tickets found</p>
            </div>
          </CardContent>
        </Card>
      )}

      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title="Ticket Details"
      >
        {selectedTicket && (
          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-purple-50 border-l-4 border-purple-600">
              <h3 className="text-purple-900">{selectedTicket.ticketNumber}</h3>
              <p className="text-sm text-purple-700 mt-1">Violation Ticket</p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Status</p>
                <StatusChip status={selectedTicket.status} />
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Student</p>
                <p className="text-[var(--gray-900)]">{selectedTicket.studentName}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Violation Type</p>
                <p className="text-[var(--gray-900)]">{selectedTicket.violationType}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Category</p>
                <StatusChip status={selectedTicket.category} variant="severity" />
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Issued Date</p>
                <p className="text-[var(--gray-900)]">{selectedTicket.issuedDate}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Due Date</p>
                <p className="text-[var(--gray-900)]">{selectedTicket.dueDate}</p>
              </div>

              <div>
                <p className="text-sm text-[var(--gray-600)] mb-1">Issued By</p>
                <p className="text-[var(--gray-900)]">{selectedTicket.issuedBy}</p>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--gray-200)] space-y-3">
              {selectedTicket.status === 'issued' && (
                <Button 
                  variant="success" 
                  className="w-full"
                  icon={<CheckCircle className="w-4 h-4" />}
                  onClick={() => {
                    handleAcknowledge(selectedTicket);
                    setIsDrawerOpen(false);
                  }}
                >
                  Acknowledge Ticket
                </Button>
              )}
              {selectedTicket.status === 'acknowledged' && (
                <Button 
                  variant="primary" 
                  className="w-full"
                  onClick={() => {
                    handleComplete(selectedTicket);
                    setIsDrawerOpen(false);
                  }}
                >
                  Mark as Completed
                </Button>
              )}
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
