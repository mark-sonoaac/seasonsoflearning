export const DEMO_DATE = '2026-03-06';

// Hidden devops account — not listed in any staff table
export const DEV_USER = {
  id: 0,
  name: 'sonoaacOS',
  loginCode: 'sonoaacOS',
  passcode: 'sonoaacOS-0000017',
  role: 'devops',
  title: 'System Administrator',
  employeeId: '0000000',
  avatarColor: 'pink',
  active: true,
  locationId: null,
};

export const MOCK_STAFF = [
  // Owners
  { id: 1, name: 'Inger Pierce',   loginCode: 'O1000001', passcode: 'Owner001', employeeId: '1000001', role: 'owner',      title: 'Administrator',       active: true,  avatarColor: 'pink',   locationId: null },
  { id: 2, name: 'Davante Smith',  loginCode: 'O1000002', passcode: 'Owner002', employeeId: '1000002', role: 'owner',      title: 'Executive Director',  active: true,  avatarColor: 'pink',   locationId: null },
  // Manager
  { id: 3, name: 'Sam Davis',      loginCode: 'M2000001', passcode: '0000000',  employeeId: '2000001', role: 'manager',    title: 'Camp Manager',        active: true,  avatarColor: 'pink',   locationId: null },
  // Supervisor
  { id: 10, name: 'Jamie Brooks',  loginCode: 'S4000001', passcode: '0000000',  employeeId: '4000001', role: 'supervisor', title: 'Lead Counselor',      active: true,  avatarColor: 'blue',   locationId: null },
  // Employees
  { id: 4, name: 'Maya Chen',      loginCode: 'E3849201', passcode: '0000000',  employeeId: '3849201', role: 'employee',   title: 'Counselor',           active: true,  avatarColor: 'blue',   locationId: null },
  { id: 5, name: 'Jordan Smith',   loginCode: 'E3002341', passcode: '0000000',  employeeId: '3002341', role: 'employee',   title: 'Counselor',           active: true,  avatarColor: 'red',    locationId: null },
  { id: 6, name: 'Taylor Park',    loginCode: 'E3807823', passcode: '0000000',  employeeId: '3807823', role: 'employee',   title: 'Counselor',           active: true,  avatarColor: 'green',  locationId: null },
  { id: 7, name: 'Alex Ramos',     loginCode: 'E3085614', passcode: '0000000',  employeeId: '3085614', role: 'employee',   title: 'Counselor',           active: false, avatarColor: 'yellow', locationId: null },
  { id: 8, name: 'Kim Nguyen',     loginCode: 'E3709032', passcode: '0000000',  employeeId: '3709032', role: 'employee',   title: 'Counselor',           active: true,  avatarColor: 'orange', locationId: null },
  { id: 9, name: 'Riley Lee',      loginCode: 'E3554421', passcode: '0000000',  employeeId: '3554421', role: 'employee',   title: 'Counselor',           active: true,  avatarColor: 'purple', locationId: null },
];

export const MOCK_GROUPS = [
  { counselorId: 5,  ageGroup: '0-5',  colorBand: 'red'    },
  { counselorId: 4,  ageGroup: '6-7',  colorBand: 'blue'   },
  { counselorId: 9,  ageGroup: '6-7',  colorBand: 'purple' },
  { counselorId: 7,  ageGroup: '0-5',  colorBand: 'yellow' },
  { counselorId: 6,  ageGroup: '8-15', colorBand: 'green'  },
  { counselorId: 8,  ageGroup: '8-15', colorBand: 'orange' },
];

export const MOCK_CHILDREN = [
  {
    id: 1,
    firstName: 'Lily', lastName: 'Anderson', nickname: 'Lily',
    dateOfBirth: '', age: 6, colorBand: 'blue', counselorId: 4,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
  {
    id: 2,
    firstName: 'Noah', lastName: 'Williams', nickname: '',
    dateOfBirth: '', age: 7, colorBand: 'blue', counselorId: 4,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
  {
    id: 3,
    firstName: 'Sofia', lastName: 'Johnson', nickname: '',
    dateOfBirth: '', age: 6, colorBand: 'blue', counselorId: 4,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
  {
    id: 4,
    firstName: 'Ethan', lastName: 'Torres', nickname: '',
    dateOfBirth: '', age: 7, colorBand: 'blue', counselorId: 4,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
  {
    id: 5,
    firstName: 'Ethan', lastName: 'Garcia', nickname: '',
    dateOfBirth: '', age: 4, colorBand: 'red', counselorId: 5,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
  {
    id: 6,
    firstName: 'Mia', lastName: 'Thompson', nickname: '',
    dateOfBirth: '', age: 11, colorBand: 'green', counselorId: 6,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
  {
    id: 7,
    firstName: 'Aiden', lastName: 'Brown', nickname: '',
    dateOfBirth: '', age: 6, colorBand: 'purple', counselorId: 9,
    address: { line1: '', line2: '', city: '', state: 'NJ', zip: '' },
    allergies: '',
    mother: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    father: { firstName: '', lastName: '', employer: '', address: { line1: '', city: '', state: 'NJ', zip: '' }, phone: '' },
    emergencyContacts: [
      { firstName: '', lastName: '', relation: '', phone: '' },
      { firstName: '', lastName: '', relation: '', phone: '' },
    ],
  },
];

export const MOCK_ACTIVITIES = [
  { id: 1,  name: 'Watercolor Painting', category: 'Art',      ageGroups: ['6-7','8-15'],       duration: 45 },
  { id: 2,  name: 'Relay Race',          category: 'Sports',   ageGroups: ['6-7','8-15'],       duration: 30 },
  { id: 3,  name: 'STEM Lab',            category: 'STEM',     ageGroups: ['8-15'],             duration: 60 },
  { id: 4,  name: 'Music Circle',        category: 'Music',    ageGroups: ['0-5','6-7'],        duration: 30 },
  { id: 5,  name: 'Drama Workshop',      category: 'Drama',    ageGroups: ['6-7','8-15'],       duration: 45 },
  { id: 6,  name: 'Swimming - Beginner', category: 'Swimming', ageGroups: ['0-5','6-7'],        duration: 45 },
  { id: 7,  name: 'Robotics',            category: 'STEM',     ageGroups: ['8-15'],             duration: 60 },
  { id: 8,  name: 'Soccer',              category: 'Sports',   ageGroups: ['6-7','8-15'],       duration: 45 },
  { id: 9,  name: 'Painting',            category: 'Art',      ageGroups: ['6-7','8-15'],       duration: 45 },
  { id: 10, name: 'Talent Show',         category: 'Music',    ageGroups: ['0-5','6-7','8-15'], duration: 60 },
  { id: 11, name: 'Free Swim',           category: 'Swimming', ageGroups: ['0-5','6-7','8-15'], duration: 60 },
];

export const MOCK_SCHEDULE = {
  '2026-03-02': [
    { activityId: 9,  name: 'Art',        category: 'Art'    },
    { activityId: 2,  name: 'Relay Race', category: 'Sports' },
  ],
  '2026-03-03': [
    { activityId: 3,  name: 'STEM Lab', category: 'STEM'  },
    { activityId: 4,  name: 'Music',    category: 'Music' },
  ],
  '2026-03-04': [
    { activityId: 6, name: 'Swimming', category: 'Swimming' },
    { activityId: 5, name: 'Drama',    category: 'Drama'    },
  ],
  '2026-03-05': [
    { activityId: 9, name: 'Painting',  category: 'Art'    },
    { activityId: 8, name: 'Soccer',    category: 'Sports' },
    { activityId: 7, name: 'Robotics',  category: 'STEM'   },
  ],
  '2026-03-06': [
    { activityId: 10, name: 'Talent Show', category: 'Music'    },
    { activityId: 11, name: 'Free Swim',   category: 'Swimming' },
  ],
};

export const MOCK_CLOCK_RECORDS = [
  { id: 1,  userId: 4, date: '2026-03-06', clockIn: '08:03', clockOut: null,    fcFlag: false },
  { id: 2,  userId: 5, date: '2026-03-06', clockIn: '07:55', clockOut: null,    fcFlag: false },
  { id: 3,  userId: 6, date: '2026-03-06', clockIn: '08:10', clockOut: null,    fcFlag: false },
  { id: 4,  userId: 8, date: '2026-03-06', clockIn: '08:00', clockOut: null,    fcFlag: false },
  { id: 5,  userId: 9, date: '2026-03-06', clockIn: '08:12', clockOut: null,    fcFlag: false },
  { id: 6,  userId: 3, date: '2026-03-06', clockIn: '07:45', clockOut: null,    fcFlag: false },
  { id: 7,  userId: 4, date: '2026-03-05', clockIn: '08:10', clockOut: '17:45', fcFlag: false },
  { id: 8,  userId: 5, date: '2026-03-05', clockIn: '08:02', clockOut: '17:50', fcFlag: false },
  { id: 9,  userId: 7, date: '2026-03-05', clockIn: '08:30', clockOut: '18:00', fcFlag: true  },
  { id: 10, userId: 4, date: '2026-03-04', clockIn: '07:55', clockOut: '18:00', fcFlag: true  },
  { id: 11, userId: 6, date: '2026-03-04', clockIn: '08:08', clockOut: '17:55', fcFlag: false },
  { id: 12, userId: 9, date: '2026-03-04', clockIn: '08:20', clockOut: '17:40', fcFlag: false },
  { id: 13, userId: 4, date: '2026-03-03', clockIn: '08:02', clockOut: '17:58', fcFlag: false },
];

export const MOCK_MANAGER_PERMISSIONS = {
  3: {
    addUsers:       true,
    deleteUsers:    false,
    editActivities: true,
    viewAllLogs:    true,
    editCalendar:   true,
  },
};

// Owner-controlled toggle: whether child health/family info is accessible
export const MOCK_SYSTEM_SETTINGS = {
  autoClockoutTime:     '18:00',
  pinLockoutThreshold:  5,
  fcFlagColor:          '#e53935',
  childInfoEnabled:     true,   // owner can toggle on/off
};
