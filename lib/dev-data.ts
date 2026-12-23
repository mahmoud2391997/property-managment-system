import type { PaymentWithDetails } from '@/lib/payments-utils'
import type { PropertyWithDetails } from '@/lib/properties-utils'
import type { RoomWithDetails } from '@/lib/rooms-utils'
import type { TenantWithDetails } from '@/lib/tenants-utils'
import type { Notification, Project, Task, Ticket } from '@/types'

export const devPayments: PaymentWithDetails[] = [
  {
    id: 'pay-1',
    type: 'Rental',
    property: 'A-101',
    property_id: 'prop-1',
    room: 'Master Bedroom',
    room_id: 'room-1',
    lease_id: 'lease-1',
    lease_reference_id: 'LS-2025-001',
    due_date: '2025-02-05',
    issued_at: '2025-01-05T10:00:00Z',
    recurring_pattern: 'Recurring',
    recurring_pattern_description: 'Monthly',
    amount: 2500,
    status: 'Paid',
    payment_percentage: 100,
    remaining_amount: 0,
    has_pending_payments: false,
    tenant_name: 'Ahmad bin Ali',
    tenant_picture: '',
    tenant_color: '#3B82F6',
    latest_payment_timestamp: '2025-02-05T10:30:00Z',
    payment_evidence: null,
    late_payment_charges: [],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  },
  {
    id: 'pay-2',
    type: 'Rental',
    property: 'B-201',
    property_id: 'prop-3',
    room: 'Master Bedroom',
    room_id: 'room-3',
    lease_id: 'lease-2',
    lease_reference_id: 'LS-2025-002',
    due_date: '2025-02-01',
    issued_at: '2025-01-01T10:00:00Z',
    recurring_pattern: 'Recurring',
    recurring_pattern_description: 'Monthly',
    amount: 1800,
    status: 'Paid Late',
    payment_percentage: 100,
    remaining_amount: 0,
    has_pending_payments: false,
    tenant_name: 'Siti Aminah binti Omar',
    tenant_picture: '',
    tenant_color: '#10B981',
    latest_payment_timestamp: '2025-02-03T14:20:00Z',
    payment_evidence: null,
    late_payment_charges: [{ days_after_due: 2, amount: 50 }],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  },
  {
    id: 'pay-3',
    type: 'Rental',
    property: 'A-101',
    property_id: 'prop-1',
    room: 'Bedroom 2',
    room_id: 'room-2',
    lease_id: 'lease-4',
    lease_reference_id: 'LS-2024-005',
    due_date: '2025-02-10',
    issued_at: '2025-01-10T10:00:00Z',
    recurring_pattern: 'Recurring',
    recurring_pattern_description: 'Monthly',
    amount: 2000,
    status: 'Pending',
    payment_percentage: 0,
    remaining_amount: 2000,
    has_pending_payments: true,
    tenant_name: 'Raj Kumar',
    tenant_picture: '',
    tenant_color: '#F59E0B',
    latest_payment_timestamp: '2025-01-10T09:15:00Z',
    payment_evidence: null,
    late_payment_charges: [],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  },
  {
    id: 'pay-4',
    type: 'Electricity_Bill',
    property: 'A-101',
    property_id: 'prop-1',
    room: 'Whole unit',
    room_id: null,
    lease_id: 'lease-1',
    lease_reference_id: 'LS-2025-001',
    due_date: '2025-02-15',
    issued_at: '2025-01-15T10:00:00Z',
    recurring_pattern: 'Recurring',
    recurring_pattern_description: 'Monthly',
    amount: 350,
    status: 'Overdue',
    payment_percentage: 0,
    remaining_amount: 350,
    has_pending_payments: true,
    tenant_name: 'Ahmad bin Ali',
    tenant_picture: '',
    tenant_color: '#3B82F6',
    latest_payment_timestamp: '2024-12-15T11:00:00Z',
    payment_evidence: null,
    late_payment_charges: [{ days_after_due: 10, amount: 100 }],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  },
  {
    id: 'pay-5',
    type: 'Lease_Initial_Charges',
    property: 'D-401',
    property_id: 'prop-5',
    room: 'Whole unit',
    room_id: null,
    lease_id: 'lease-3',
    lease_reference_id: 'LS-2025-003',
    due_date: '2024-12-20',
    issued_at: '2024-12-20T10:00:00Z',
    recurring_pattern: 'One-time',
    recurring_pattern_description: 'Security Deposit',
    amount: 6400,
    status: 'Paid',
    payment_percentage: 100,
    remaining_amount: 0,
    has_pending_payments: false,
    tenant_name: 'John Smith',
    tenant_picture: '',
    tenant_color: '#8B5CF6',
    latest_payment_timestamp: '2024-12-20T16:45:00Z',
    payment_evidence: null,
    late_payment_charges: [],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  },
  {
    id: 'pay-6',
    type: 'Rental',
    property: 'A-101',
    property_id: 'prop-1',
    room: 'Master Bedroom',
    room_id: 'room-1',
    lease_id: 'lease-1',
    lease_reference_id: 'LS-2025-001',
    due_date: '2025-03-05',
    issued_at: '2025-02-05T10:00:00Z',
    recurring_pattern: 'Recurring',
    recurring_pattern_description: 'Monthly',
    amount: 2500,
    status: 'Pending',
    payment_percentage: 0,
    remaining_amount: 2500,
    has_pending_payments: true,
    tenant_name: 'Ahmad bin Ali',
    tenant_picture: '',
    tenant_color: '#3B82F6',
    latest_payment_timestamp: '2025-02-05T10:30:00Z',
    payment_evidence: null,
    late_payment_charges: [],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  },
  {
    id: 'pay-7',
    type: 'Parking',
    property: 'B-201',
    property_id: 'prop-3',
    room: 'Whole unit',
    room_id: null,
    lease_id: 'lease-2',
    lease_reference_id: 'LS-2025-002',
    due_date: '2025-02-01',
    issued_at: '2025-01-01T10:00:00Z',
    recurring_pattern: 'Recurring',
    recurring_pattern_description: 'Monthly',
    amount: 200,
    status: 'Partially Paid',
    payment_percentage: 50,
    remaining_amount: 100,
    has_pending_payments: true,
    tenant_name: 'Siti Aminah binti Omar',
    tenant_picture: '',
    tenant_color: '#10B981',
    latest_payment_timestamp: '2025-02-01T08:00:00Z',
    payment_evidence: null,
    late_payment_charges: [],
    can_edit: true,
    fpx_cooling_remaining_minutes: null
  }
]

export const devProperties: PropertyWithDetails[] = [
  {
    id: 'prop-1',
    code: 'A-101',
    address: '123 Jalan Sultan, Kuala Lumpur',
    project: 'Sunset Residences',
    type: 'Condominium',
    status: 'Occupied',
    isBooked: false,
    features: { wifi: true, water_heater: true }
  },
  {
    id: 'prop-2',
    code: 'A-102',
    address: '125 Jalan Sultan, Kuala Lumpur',
    project: 'Sunset Residences',
    type: 'Condominium',
    status: 'Vacant',
    isBooked: false
  },
  {
    id: 'prop-3',
    code: 'B-201',
    address: '456 Jalan Ampang, Kuala Lumpur',
    project: 'Sunset Residences',
    type: 'Apartment',
    status: 'Occupied',
    isBooked: false,
    features: { wifi: true, cleaning_service: true }
  },
  {
    id: 'prop-4',
    code: 'C-301',
    address: '789 Jalan Tun Razak, Selangor',
    project: 'Green Valley Apartments',
    type: 'Studio',
    status: 'Pending_Inspection',
    isBooked: false
  },
  {
    id: 'prop-5',
    code: 'D-401',
    address: '321 Jalan Bukit Bintang, Kuala Lumpur',
    project: 'City Center Condos',
    type: 'Penthouse',
    status: 'Under_Preparation',
    isBooked: false,
    features: { wifi: true, water_heater: true, dryer: true }
  },
  {
    id: 'prop-6',
    code: 'E-501',
    address: '654 Jalan Imbi, Kuala Lumpur',
    project: 'City Center Condos',
    type: 'Condominium',
    status: 'Vacant',
    isBooked: false
  }
]

export const devTenants: TenantWithDetails[] = [
  {
    id: 'tenant-1',
    type: 'Individual',
    profile_pic: null,
    profile_thumb: null,
    first_name: 'Ahmad',
    last_name: 'bin Ali',
    identity_type: 'mykad',
    identity_number: '800101-10-5555',
    phone_number: '+6012-345-6789',
    email: 'ahmad.ali@email.com',
    accountStatus: 'Activated',
    inviteSent: true,
    activeLeaseCount: 1,
    activeBookingCount: 0,
    rental_status: 'Renting'
  },
  {
    id: 'tenant-2',
    type: 'Individual',
    profile_pic: null,
    profile_thumb: null,
    first_name: 'Siti Aminah',
    last_name: 'binti Omar',
    identity_type: 'mykad',
    identity_number: '850505-08-4444',
    phone_number: '+6013-456-7890',
    email: 'siti.aminah@email.com',
    accountStatus: 'Activated',
    inviteSent: true,
    activeLeaseCount: 1,
    activeBookingCount: 0,
    rental_status: 'Renting'
  },
  {
    id: 'tenant-3',
    type: 'Individual',
    profile_pic: null,
    profile_thumb: null,
    first_name: 'John',
    last_name: 'Smith',
    identity_type: 'passport',
    identity_number: 'A12345678',
    phone_number: '+6014-567-8901',
    email: 'john.smith@email.com',
    accountStatus: 'Activated',
    inviteSent: false,
    activeLeaseCount: 0,
    activeBookingCount: 1,
    rental_status: 'Not Renting'
  },
  {
    id: 'tenant-4',
    type: 'Individual',
    profile_pic: null,
    profile_thumb: null,
    first_name: 'Maria',
    last_name: 'Garcia',
    identity_type: 'passport',
    identity_number: 'B98765432',
    phone_number: '+6017-678-9012',
    email: 'maria.garcia@email.com',
    accountStatus: 'Pending',
    inviteSent: true,
    activeLeaseCount: 0,
    activeBookingCount: 0,
    rental_status: 'Not Renting'
  },
  {
    id: 'tenant-5',
    type: 'Individual',
    profile_pic: null,
    profile_thumb: null,
    first_name: 'Raj',
    last_name: 'Kumar',
    identity_type: 'mykad',
    identity_number: '880404-16-1111',
    phone_number: '+6019-789-0123',
    email: 'raj.kumar@email.com',
    accountStatus: 'Activated',
    inviteSent: true,
    activeLeaseCount: 1,
    activeBookingCount: 0,
    rental_status: 'Renting'
  }
]

export const devTickets: Ticket[] = [
  {
    id: 'TK-2025-001',
    ticket_id: 'ticket-1',
    type: 'Maintenance',
    title: 'Air conditioner not cooling',
    description: 'The air conditioner in the master bedroom is not cooling properly. It makes unusual noises.',
    property: 'A-101',
    room: 'Master Bedroom',
    tenant_name: 'Ahmad bin Ali',
    tenant_picture: '',
    issue_timestamp: '2025-01-10T09:30:00Z',
    staff_name: 'Mike Johnson',
    staff_picture: '',
    assigner_name: 'Admin',
    assignment_timestamp: '2025-01-10T10:00:00Z',
    status: 'In Progress'
  },
  {
    id: 'TK-2025-002',
    ticket_id: 'ticket-2',
    type: 'Maintenance',
    title: 'Leaking faucet in bathroom',
    description: 'The bathroom faucet is leaking continuously. Water is dripping even when turned off.',
    property: 'B-201',
    room: 'Whole unit',
    tenant_name: 'Siti Aminah binti Omar',
    tenant_picture: '',
    issue_timestamp: '2025-01-12T14:15:00Z',
    staff_name: 'Sarah Lee',
    staff_picture: '',
    assigner_name: 'Admin',
    assignment_timestamp: '2025-01-12T15:00:00Z',
    status: 'Open'
  },
  {
    id: 'TK-2025-003',
    ticket_id: 'ticket-3',
    type: 'Maintenance',
    title: 'Light fixture not working',
    description: 'The ceiling light in the living room is not working. Changed bulb but still no power.',
    property: 'C-301',
    room: 'Whole unit',
    tenant_name: 'John Smith',
    tenant_picture: '',
    issue_timestamp: '2025-01-15T11:00:00Z',
    status: 'Open',
    assignment_timestamp: '2025-01-15T11:30:00Z'
  },
  {
    id: 'TK-2025-004',
    ticket_id: 'ticket-4',
    type: 'Maintenance',
    title: 'Door lock jammed',
    description: 'The main door lock is difficult to turn. Sometimes gets stuck.',
    property: 'A-101',
    room: 'Whole unit',
    tenant_name: 'Ahmad bin Ali',
    tenant_picture: '',
    issue_timestamp: '2025-01-08T16:30:00Z',
    staff_name: 'Mike Johnson',
    staff_picture: '',
    assigner_name: 'Admin',
    assignment_timestamp: '2025-01-08T17:00:00Z',
    status: 'Resolved'
  },
  {
    id: 'TK-2025-005',
    ticket_id: 'ticket-5',
    type: 'Aircon Top-Up',
    title: 'Request for aircon credit top-up',
    description: 'Need to add RM50 to aircon credit for unit B-201.',
    property: 'B-201',
    room: 'Whole unit',
    tenant_name: 'Siti Aminah binti Omar',
    tenant_picture: '',
    issue_timestamp: '2025-01-14T08:00:00Z',
    status: 'Open',
    assignment_timestamp: '2025-01-14T08:30:00Z'
  }
]

export const devExpenses = [
  {
    id: 'exp-1',
    category: 'Property_Related',
    type: 'Maintenance',
    description: 'Aircond servicing at unit A-101',
    context_label: 'A-101',
    context_label_href: '/properties/prop-1/overview',
    context_id: 'prop-1',
    context_subtitle: 'Taman Melati Residence',
    context_subtitle_href: null,
    due_date: new Date('2026-12-10T10:00:00Z'),
    recurring_pattern: 'One-time' as const,
    recurring_pattern_description: 'One-time',
    amount: 450,
    status: 'Paid' as const,
    payment_percentage: 100,
    has_pending_payments: false,
    latest_payment_timestamp: '2026-12-10T12:00:00Z',
    is_asset: false
  },
  {
    id: 'exp-2',
    category: 'Property_Related',
    type: 'Utilities',
    description: 'Water bill for unit B-201',
    context_label: 'B-201',
    context_label_href: '/properties/prop-3/overview',
    context_id: 'prop-3',
    context_subtitle: 'Bandar Baru Suites',
    context_subtitle_href: null,
    due_date: new Date('2026-12-18T10:00:00Z'),
    recurring_pattern: 'Recurring' as const,
    recurring_pattern_description: 'Monthly',
    amount: 1280,
    status: 'Pending' as const,
    payment_percentage: 0,
    has_pending_payments: true,
    latest_payment_timestamp: '2026-12-01T09:00:00Z',
    is_asset: false
  },
  {
    id: 'exp-3',
    category: 'Property_Related',
    type: 'Cleaning',
    description: 'Deep cleaning before new tenancy at A-101',
    context_label: 'A-101',
    context_label_href: '/properties/prop-1/overview',
    context_id: 'prop-1',
    context_subtitle: 'Taman Melati Residence',
    context_subtitle_href: null,
    due_date: new Date('2026-12-22T10:00:00Z'),
    recurring_pattern: 'One-time' as const,
    recurring_pattern_description: 'One-time',
    amount: 300,
    status: 'Overdue' as const,
    payment_percentage: 0,
    has_pending_payments: true,
    latest_payment_timestamp: '2026-12-05T09:00:00Z',
    is_asset: false
  }
]

export const devProjects: Project[] = [
  { id: 'project-1', name: 'Taman Melati Residence', state: 'Active', property_count: 3 },
  { id: 'project-2', name: 'Bandar Baru Suites', state: 'Active', property_count: 2 },
  { id: 'project-3', name: 'Lakeview Terrace', state: 'Draft', property_count: 1 }
]

export const devRooms: RoomWithDetails[] = [
  {
    id: 'room-1',
    title: 'Master Bedroom',
    propertyId: 'prop-1',
    property: 'A-101',
    project: 'Taman Melati Residence',
    status: 'Occupied',
    isBooked: null,
    tenantPhone: '+60 12-345 6789',
    features: { wifi: true, ac: true, queen_bed: true, toilet: true }
  },
  {
    id: 'room-2',
    title: 'Bedroom 2',
    propertyId: 'prop-1',
    property: 'A-101',
    project: 'Taman Melati Residence',
    status: 'Vacant',
    isBooked: null,
    features: { wifi: true, ac: true, balcony: true }
  },
  {
    id: 'room-3',
    title: 'Master Bedroom',
    propertyId: 'prop-3',
    property: 'B-201',
    project: 'Bandar Baru Suites',
    status: 'Under_Preparation',
    isBooked: null,
    features: { cleaning_service: true, ac: true }
  }
]

export const devOwners = [
  {
    id: 'owner-1',
    first_name: 'Aisyah',
    last_name: 'Rahman',
    phone_number: '+60 12-345 6789',
    email: 'aisyah.rahman@example.com',
    profile_pic: null,
    profile_thumb: null,
    _count: { properties: 3 },
    currentContractCount: 1
  },
  {
    id: 'owner-2',
    first_name: 'Daniel',
    last_name: 'Tan',
    phone_number: '+60 16-888 2210',
    email: 'daniel.tan@example.com',
    profile_pic: null,
    profile_thumb: null,
    _count: { properties: 2 },
    currentContractCount: 1
  },
  {
    id: 'owner-3',
    first_name: 'Priya',
    last_name: 'Nair',
    phone_number: '+60 13-770 4455',
    email: 'priya.nair@example.com',
    profile_pic: null,
    profile_thumb: null,
    _count: { properties: 1 },
    currentContractCount: 0
  }
]

export const devAgents = [
  {
    id: 'agent-1',
    first_name: 'Farid',
    last_name: 'Ismail',
    phone_number: '+60 12-908 1177',
    email: 'farid.ismail@example.com',
    _count: { leases: 4 }
  },
  {
    id: 'agent-2',
    first_name: 'Mei Ling',
    last_name: 'Chong',
    phone_number: '+60 17-455 9032',
    email: 'meiling.chong@example.com',
    _count: { leases: 2 }
  },
  {
    id: 'agent-3',
    first_name: 'Hafiz',
    last_name: 'Azman',
    phone_number: '+60 19-230 7741',
    email: 'hafiz.azman@example.com',
    _count: { leases: 0 }
  }
]

export const devVendors = [
  {
    id: 'vendor-1',
    name: 'CoolCare Aircond Services',
    phone_number: '+60 12-556 7788',
    email: 'service@coolcare.example.com'
  },
  {
    id: 'vendor-2',
    name: 'Sparkle Home Cleaning',
    phone_number: '+60 16-220 3344',
    email: 'hello@sparkleclean.example.com'
  },
  {
    id: 'vendor-3',
    name: 'FixIt Plumbing Works',
    phone_number: '+60 13-889 6600',
    email: 'support@fixitplumbing.example.com'
  }
]

export const devStaff = [
  {
    id: 'staff-1',
    staff_id: 'STF-0001',
    first_name: 'Demo',
    last_name: 'User',
    phone_number: '+60 12-000 0001',
    role_id: 'role-1',
    profile_pic: null,
    profile_thumb: null,
    roles: { title: 'Owner' },
    email: 'demo@tenancypilot.com',
    accountStatus: 'Activated' as const
  },
  {
    id: 'staff-2',
    staff_id: 'STF-0002',
    first_name: 'Aina',
    last_name: 'Musa',
    phone_number: '+60 12-000 0002',
    role_id: 'role-2',
    profile_pic: null,
    profile_thumb: null,
    roles: { title: 'Property Manager' },
    email: 'aina.musa@tenancypilot.com',
    accountStatus: 'Activated' as const
  },
  {
    id: 'staff-3',
    staff_id: 'STF-0003',
    first_name: 'Ravi',
    last_name: 'Kumar',
    phone_number: '+60 12-000 0003',
    role_id: 'role-3',
    profile_pic: null,
    profile_thumb: null,
    roles: { title: 'Maintenance Staff' },
    email: 'ravi.kumar@tenancypilot.com',
    accountStatus: 'Pending' as const
  }
]

export const devTasks: Task[] = [
  {
    id: 'TSK-20250000001',
    task_id: 'task-1',
    type: 'Maintenance',
    priority: 'High',
    title: 'Replace leaking kitchen faucet',
    description: 'Tenant reported a slow leak under the kitchen sink at unit A-101.',
    property: 'A-101',
    room: 'Whole unit',
    due_date: '2026-12-30T10:00:00Z',
    created_by_name: 'Demo User',
    created_at: '2026-12-20T09:00:00Z',
    staff_name: 'Ravi Kumar',
    status: 'In Progress'
  },
  {
    id: 'TSK-20250000002',
    task_id: 'task-2',
    type: 'Inspection',
    priority: 'Medium',
    title: 'Pre-move-in inspection for B-201',
    description: 'Check aircond, plumbing and furniture condition before new tenant moves in.',
    property: 'B-201',
    room: 'Master Bedroom',
    due_date: '2027-01-05T09:00:00Z',
    created_by_name: 'Demo User',
    created_at: '2026-12-21T14:30:00Z',
    status: 'Open'
  },
  {
    id: 'TSK-20250000003',
    task_id: 'task-3',
    type: 'Cleaning',
    priority: 'Low',
    title: 'Deep clean vacant room',
    description: 'Schedule cleaning service for Bedroom 2 at unit A-101.',
    property: 'A-101',
    room: 'Bedroom 2',
    due_date: '2026-12-28T11:00:00Z',
    created_by_name: 'Aina Musa',
    created_at: '2026-12-22T08:15:00Z',
    staff_name: 'Aina Musa',
    status: 'Resolved'
  }
]

export const devNotifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'Rent payment received',
    message: 'Ahmad bin Ali paid RM 2,500 for unit A-101.',
    reference_id: 'pay-1',
    reference_type: 'payments',
    is_read: false,
    created_at: '2026-12-22T09:15:00Z',
    page: '/payments',
    performer_type: 'tenant',
    performer_name: 'Ahmad bin Ali',
    performer_picture: null
  },
  {
    id: 'notif-2',
    title: 'New maintenance ticket',
    message: 'Ticket TK-2025-005 was created for unit B-201.',
    reference_id: 'ticket-5',
    reference_type: 'tickets',
    is_read: false,
    created_at: '2026-12-21T16:40:00Z',
    page: '/tickets',
    performer_type: 'tenant',
    performer_name: 'Siti Aminah binti Omar',
    performer_picture: null
  },
  {
    id: 'notif-3',
    title: 'Task assigned to you',
    message: 'Pre-move-in inspection for B-201 is due next week.',
    reference_id: 'task-2',
    reference_type: 'tasks',
    is_read: true,
    created_at: '2026-12-20T10:05:00Z',
    page: '/tasks',
    performer_type: 'staff',
    performer_name: 'Aina Musa',
    performer_picture: null
  }
]
