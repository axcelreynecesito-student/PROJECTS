// Mock data for the Student Violation & Ticketing System

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  college?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface College {
  id: string;
  code: string;
  name: string;
  dean: string;
  contactEmail: string;
  studentCount: number;
  status: 'active' | 'inactive';
}

export interface Student {
  id: string;
  studentNumber: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  college: string;
  program: string;
  yearLevel: number;
  email: string;
  contactNumber: string;
  status: 'active' | 'inactive' | 'graduated' | 'suspended';
  violationCount: number;
}

export interface ViolationType {
  id: string;
  code: string;
  name: string;
  description: string;
  category: 'minor' | 'major' | 'grave';
  severity: number;
  defaultSanction: string;
  status: 'active' | 'inactive';
}

export interface Violation {
  id: string;
  studentId: string;
  studentName: string;
  violationTypeId: string;
  violationType: string;
  category: 'minor' | 'major' | 'grave';
  description: string;
  location: string;
  dateOccurred: string;
  reportedBy: string;
  status: 'pending' | 'confirmed' | 'dismissed' | 'appealed';
  createdAt: string;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  violationId: string;
  studentId: string;
  studentName: string;
  violationType: string;
  category: 'minor' | 'major' | 'grave';
  issuedDate: string;
  dueDate: string;
  status: 'issued' | 'acknowledged' | 'completed' | 'overdue';
  issuedBy: string;
}

export interface Appeal {
  id: string;
  ticketId: string;
  ticketNumber: string;
  studentId: string;
  studentName: string;
  reason: string;
  supporting: string;
  filedDate: string;
  status: 'pending' | 'under review' | 'approved' | 'rejected';
  reviewedBy?: string;
  reviewDate?: string;
  reviewNotes?: string;
}

export interface Sanction {
  id: string;
  violationId: string;
  studentId: string;
  studentName: string;
  sanctionType: string;
  description: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'waived';
  imposedBy: string;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Admin User',
    email: 'admin@csu.edu.ph',
    role: 'admin',
    status: 'active',
    createdAt: '2024-01-15'
  },
  {
    id: 'u2',
    name: 'Maria Santos',
    email: 'maria.santos@csu.edu.ph',
    role: 'staff',
    college: 'COE',
    status: 'active',
    createdAt: '2024-02-20'
  },
  {
    id: 'u3',
    name: 'Juan Dela Cruz',
    email: 'juan.delacruz@csu.edu.ph',
    role: 'staff',
    college: 'CCS',
    status: 'active',
    createdAt: '2024-03-10'
  }
];

// Mock Colleges
export const mockColleges: College[] = [
  {
    id: 'c1',
    code: 'CCS',
    name: 'College of Computer Studies',
    dean: 'Dr. Roberto Garcia',
    contactEmail: 'ccs@csu.edu.ph',
    studentCount: 1250,
    status: 'active'
  },
  {
    id: 'c2',
    code: 'COE',
    name: 'College of Engineering',
    dean: 'Dr. Ana Reyes',
    contactEmail: 'coe@csu.edu.ph',
    studentCount: 980,
    status: 'active'
  },
  {
    id: 'c3',
    code: 'CBA',
    name: 'College of Business Administration',
    dean: 'Dr. Carlos Mendoza',
    contactEmail: 'cba@csu.edu.ph',
    studentCount: 1100,
    status: 'active'
  },
  {
    id: 'c4',
    code: 'CAS',
    name: 'College of Arts and Sciences',
    dean: 'Dr. Sofia Torres',
    contactEmail: 'cas@csu.edu.ph',
    studentCount: 850,
    status: 'active'
  },
  {
    id: 'c5',
    code: 'CED',
    name: 'College of Education',
    dean: 'Dr. Miguel Flores',
    contactEmail: 'ced@csu.edu.ph',
    studentCount: 720,
    status: 'active'
  }
];

// Mock Students
export const mockStudents: Student[] = [
  {
    id: 's1',
    studentNumber: '2021-00123',
    firstName: 'John',
    lastName: 'Rivera',
    middleName: 'Santos',
    college: 'CCS',
    program: 'BS Computer Science',
    yearLevel: 3,
    email: 'john.rivera@student.csu.edu.ph',
    contactNumber: '09171234567',
    status: 'active',
    violationCount: 2
  },
  {
    id: 's2',
    studentNumber: '2022-00456',
    firstName: 'Ana',
    lastName: 'Cruz',
    middleName: 'Lopez',
    college: 'COE',
    program: 'BS Civil Engineering',
    yearLevel: 2,
    email: 'ana.cruz@student.csu.edu.ph',
    contactNumber: '09187654321',
    status: 'active',
    violationCount: 0
  },
  {
    id: 's3',
    studentNumber: '2020-00789',
    firstName: 'Michael',
    lastName: 'Ramos',
    college: 'CBA',
    program: 'BS Accountancy',
    yearLevel: 4,
    email: 'michael.ramos@student.csu.edu.ph',
    contactNumber: '09191234567',
    status: 'active',
    violationCount: 1
  },
  {
    id: 's4',
    studentNumber: '2021-00234',
    firstName: 'Sarah',
    lastName: 'Gonzales',
    middleName: 'Martinez',
    college: 'CCS',
    program: 'BS Information Technology',
    yearLevel: 3,
    email: 'sarah.gonzales@student.csu.edu.ph',
    contactNumber: '09201234567',
    status: 'active',
    violationCount: 3
  },
  {
    id: 's5',
    studentNumber: '2023-00101',
    firstName: 'James',
    lastName: 'Aquino',
    college: 'CAS',
    program: 'BS Biology',
    yearLevel: 1,
    email: 'james.aquino@student.csu.edu.ph',
    contactNumber: '09211234567',
    status: 'active',
    violationCount: 0
  }
];

// Mock Violation Types
export const mockViolationTypes: ViolationType[] = [
  {
    id: 'vt1',
    code: 'MINOR-001',
    name: 'Improper Uniform',
    description: 'Wearing incomplete or improper school uniform',
    category: 'minor',
    severity: 1,
    defaultSanction: 'Written warning',
    status: 'active'
  },
  {
    id: 'vt2',
    code: 'MINOR-002',
    name: 'Late Attendance',
    description: 'Habitual tardiness in classes',
    category: 'minor',
    severity: 2,
    defaultSanction: 'Community service (4 hours)',
    status: 'active'
  },
  {
    id: 'vt3',
    code: 'MAJOR-001',
    name: 'Academic Dishonesty',
    description: 'Cheating, plagiarism, or other forms of academic dishonesty',
    category: 'major',
    severity: 5,
    defaultSanction: 'Suspension (3 days)',
    status: 'active'
  },
  {
    id: 'vt4',
    code: 'MAJOR-002',
    name: 'Vandalism',
    description: 'Defacing or damaging university property',
    category: 'major',
    severity: 6,
    defaultSanction: 'Suspension (5 days) + Restitution',
    status: 'active'
  },
  {
    id: 'vt5',
    code: 'GRAVE-001',
    name: 'Physical Assault',
    description: 'Physical violence against students or staff',
    category: 'grave',
    severity: 9,
    defaultSanction: 'Suspension (2 weeks) or Expulsion',
    status: 'active'
  },
  {
    id: 'vt6',
    code: 'GRAVE-002',
    name: 'Drug Possession',
    description: 'Possession of illegal drugs on campus',
    category: 'grave',
    severity: 10,
    defaultSanction: 'Expulsion',
    status: 'active'
  },
  {
    id: 'vt7',
    code: 'MINOR-003',
    name: 'Littering',
    description: 'Improper disposal of trash on campus grounds',
    category: 'minor',
    severity: 1,
    defaultSanction: 'Community service (2 hours)',
    status: 'active'
  },
  {
    id: 'vt8',
    code: 'MAJOR-003',
    name: 'Unauthorized Solicitation',
    description: 'Conducting unauthorized activities or solicitation on campus',
    category: 'major',
    severity: 4,
    defaultSanction: 'Written reprimand + Fine',
    status: 'active'
  }
];

// Mock Violations
export const mockViolations: Violation[] = [
  {
    id: 'v1',
    studentId: 's1',
    studentName: 'John Rivera',
    violationTypeId: 'vt3',
    violationType: 'Academic Dishonesty',
    category: 'major',
    description: 'Caught cheating during midterm examination in Mathematics subject',
    location: 'Room 301, Main Building',
    dateOccurred: '2024-10-15',
    reportedBy: 'Prof. Garcia',
    status: 'confirmed',
    createdAt: '2024-10-15'
  },
  {
    id: 'v2',
    studentId: 's1',
    studentName: 'John Rivera',
    violationTypeId: 'vt2',
    violationType: 'Late Attendance',
    category: 'minor',
    description: 'Late for more than 5 times in Programming subject',
    location: 'Computer Laboratory 1',
    dateOccurred: '2024-11-20',
    reportedBy: 'Prof. Santos',
    status: 'confirmed',
    createdAt: '2024-11-20'
  },
  {
    id: 'v3',
    studentId: 's3',
    studentName: 'Michael Ramos',
    violationTypeId: 'vt7',
    violationType: 'Littering',
    category: 'minor',
    description: 'Disposed trash improperly at the university grounds',
    location: 'Quadrangle Area',
    dateOccurred: '2024-11-25',
    reportedBy: 'Security Guard',
    status: 'confirmed',
    createdAt: '2024-11-25'
  },
  {
    id: 'v4',
    studentId: 's4',
    studentName: 'Sarah Gonzales',
    violationTypeId: 'vt1',
    violationType: 'Improper Uniform',
    category: 'minor',
    description: 'Not wearing proper ID during class hours',
    location: 'CCS Building',
    dateOccurred: '2024-12-01',
    reportedBy: 'Security Personnel',
    status: 'pending',
    createdAt: '2024-12-01'
  },
  {
    id: 'v5',
    studentId: 's4',
    studentName: 'Sarah Gonzales',
    violationTypeId: 'vt4',
    violationType: 'Vandalism',
    category: 'major',
    description: 'Wrote graffiti on classroom walls',
    location: 'Room 205, CCS Building',
    dateOccurred: '2024-12-03',
    reportedBy: 'Building Coordinator',
    status: 'confirmed',
    createdAt: '2024-12-03'
  },
  {
    id: 'v6',
    studentId: 's4',
    studentName: 'Sarah Gonzales',
    violationTypeId: 'vt2',
    violationType: 'Late Attendance',
    category: 'minor',
    description: 'Repeatedly late in Database Systems class',
    location: 'Room 302, CCS Building',
    dateOccurred: '2024-12-05',
    reportedBy: 'Prof. Dela Cruz',
    status: 'appealed',
    createdAt: '2024-12-05'
  }
];

// Mock Tickets
export const mockTickets: Ticket[] = [
  {
    id: 't1',
    ticketNumber: 'TKT-2024-001',
    violationId: 'v1',
    studentId: 's1',
    studentName: 'John Rivera',
    violationType: 'Academic Dishonesty',
    category: 'major',
    issuedDate: '2024-10-16',
    dueDate: '2024-10-23',
    status: 'completed',
    issuedBy: 'Dean of Student Affairs'
  },
  {
    id: 't2',
    ticketNumber: 'TKT-2024-002',
    violationId: 'v2',
    studentId: 's1',
    studentName: 'John Rivera',
    violationType: 'Late Attendance',
    category: 'minor',
    issuedDate: '2024-11-21',
    dueDate: '2024-11-28',
    status: 'acknowledged',
    issuedBy: 'College Dean'
  },
  {
    id: 't3',
    ticketNumber: 'TKT-2024-003',
    violationId: 'v3',
    studentId: 's3',
    studentName: 'Michael Ramos',
    violationType: 'Littering',
    category: 'minor',
    issuedDate: '2024-11-26',
    dueDate: '2024-12-03',
    status: 'issued',
    issuedBy: 'Discipline Officer'
  },
  {
    id: 't4',
    ticketNumber: 'TKT-2024-004',
    violationId: 'v5',
    studentId: 's4',
    studentName: 'Sarah Gonzales',
    violationType: 'Vandalism',
    category: 'major',
    issuedDate: '2024-12-04',
    dueDate: '2024-12-11',
    status: 'issued',
    issuedBy: 'Dean of Student Affairs'
  }
];

// Mock Appeals
export const mockAppeals: Appeal[] = [
  {
    id: 'a1',
    ticketId: 't2',
    ticketNumber: 'TKT-2024-002',
    studentId: 's1',
    studentName: 'John Rivera',
    reason: 'Medical Emergency',
    supporting: 'I have medical certificates to prove that I was sick during those times and unable to attend class on time.',
    filedDate: '2024-11-22',
    status: 'approved',
    reviewedBy: 'Dean of Student Affairs',
    reviewDate: '2024-11-25',
    reviewNotes: 'Medical certificates verified. Appeal approved. Sanction waived.'
  },
  {
    id: 'a2',
    ticketId: 't4',
    ticketNumber: 'TKT-2024-004',
    studentId: 's4',
    studentName: 'Sarah Gonzales',
    reason: 'False Accusation',
    supporting: 'I was not present in that room during the time of the incident. I have witnesses who can testify that I was in the library.',
    filedDate: '2024-12-05',
    status: 'under review',
    reviewedBy: 'Appeals Committee',
    reviewDate: '2024-12-06'
  },
  {
    id: 'a3',
    ticketId: 't3',
    ticketNumber: 'TKT-2024-003',
    studentId: 's3',
    studentName: 'Michael Ramos',
    reason: 'Unintentional Act',
    supporting: 'The trash bin was full and I placed it beside the bin with intention to come back after class to properly dispose it.',
    filedDate: '2024-11-27',
    status: 'pending'
  }
];

// Mock Sanctions
export const mockSanctions: Sanction[] = [
  {
    id: 'sn1',
    violationId: 'v1',
    studentId: 's1',
    studentName: 'John Rivera',
    sanctionType: 'Suspension',
    description: '3-day suspension from classes',
    startDate: '2024-10-17',
    endDate: '2024-10-19',
    status: 'completed',
    imposedBy: 'Dean of Student Affairs'
  },
  {
    id: 'sn2',
    violationId: 'v2',
    studentId: 's1',
    studentName: 'John Rivera',
    sanctionType: 'Community Service',
    description: '4 hours of community service',
    startDate: '2024-11-22',
    endDate: '2024-11-29',
    status: 'waived',
    imposedBy: 'College Dean'
  },
  {
    id: 'sn3',
    violationId: 'v3',
    studentId: 's3',
    studentName: 'Michael Ramos',
    sanctionType: 'Community Service',
    description: '2 hours of community service - campus cleaning',
    startDate: '2024-11-27',
    status: 'active',
    imposedBy: 'Discipline Officer'
  },
  {
    id: 'sn4',
    violationId: 'v5',
    studentId: 's4',
    studentName: 'Sarah Gonzales',
    sanctionType: 'Suspension + Restitution',
    description: '5-day suspension and payment for damages',
    startDate: '2024-12-05',
    endDate: '2024-12-09',
    status: 'active',
    imposedBy: 'Dean of Student Affairs'
  }
];
