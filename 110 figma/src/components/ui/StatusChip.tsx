import React from 'react';

interface StatusChipProps {
  status: string;
  variant?: 'default' | 'severity';
}

export function StatusChip({ status, variant = 'default' }: StatusChipProps) {
  const getStatusColor = () => {
    const statusLower = status.toLowerCase();
    
    if (variant === 'severity') {
      switch (statusLower) {
        case 'minor':
          return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'major':
          return 'bg-orange-100 text-orange-800 border-orange-200';
        case 'grave':
          return 'bg-red-100 text-red-800 border-red-200';
        default:
          return 'bg-[var(--gray-100)] text-[var(--gray-800)] border-[var(--gray-200)]';
      }
    }
    
    // Default status colors
    switch (statusLower) {
      case 'active':
      case 'confirmed':
      case 'completed':
      case 'approved':
      case 'acknowledged':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
      case 'under review':
      case 'issued':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'inactive':
      case 'dismissed':
      case 'rejected':
      case 'overdue':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'appealed':
      case 'suspended':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'waived':
      case 'graduated':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-[var(--gray-100)] text-[var(--gray-800)] border-[var(--gray-200)]';
    }
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs border ${getStatusColor()}`}>
      {status}
    </span>
  );
}
