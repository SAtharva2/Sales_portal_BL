export interface Lead {
  id: string;
  name: string;
  mobile: string;
  pan: string;
  stage: "New" | "Pre-Offer" | "Offer Generated" | "Post-Offer";
  subStage: "Data Capture" | "Consent Pending" | "Consent Approved" | "Offer Ready" | "Link Sent";
  createdAt: string;
  assignedTo: string; // User ID
}

export type UserRole = "Admin" | "Sales Executive" | "Team Leader" | "Sales Manager";

export interface User {
  id: string;
  email: string;
  mobile: string;
  role: UserRole;
  reportingTo?: string; // User ID
  status: "Active" | "Inactive";
}

export interface GSTRecord {
  gstin: string;
  incorporationDate: string;
  legalName: string;
}

export interface UdyamRecord {
  udyamNumber: string;
  incorporationDate: string;
  enterpriseType: "Micro" | "Small" | "Medium";
}

export const MOCK_USERS: User[] = [
  {
    id: "USR-001",
    email: "admin@nbfc.com",
    mobile: "9999999999",
    role: "Admin",
    status: "Active"
  },
  {
    id: "USR-002",
    email: "manager@nbfc.com",
    mobile: "9888888888",
    role: "Sales Manager",
    status: "Active"
  },
  {
    id: "USR-003",
    email: "tl@nbfc.com",
    mobile: "9777777777",
    role: "Team Leader",
    reportingTo: "USR-002",
    status: "Active"
  },
  {
    id: "USR-004",
    email: "sales@nbfc.com",
    mobile: "9666666666",
    role: "Sales Executive",
    reportingTo: "USR-003",
    status: "Active"
  }
];

export const MOCK_LEADS: Lead[] = [
  {
    id: "LD-2023-001",
    name: "Rajesh Kumar",
    mobile: "9876543210",
    pan: "ABCDE1234F",
    stage: "New",
    subStage: "Data Capture",
    createdAt: "2023-10-26",
    assignedTo: "USR-004"
  },
  {
    id: "LD-2023-002",
    name: "Priya Sharma",
    mobile: "9988776655",
    pan: "FGHIJ5678K",
    stage: "Pre-Offer",
    subStage: "Consent Pending",
    createdAt: "2023-10-25",
    assignedTo: "USR-004"
  },
  {
    id: "LD-2023-003",
    name: "Amit Patel",
    mobile: "9123456789",
    pan: "KLMNO9012P",
    stage: "Offer Generated",
    subStage: "Link Sent",
    createdAt: "2023-10-24",
    assignedTo: "USR-004"
  }
];

export const MOCK_GST_RECORDS: GSTRecord[] = [
  {
    gstin: "27ABCDE1234F1Z5",
    incorporationDate: "2018-05-12",
    legalName: "Kumar Enterprises"
  },
  {
    gstin: "27ABCDE1234F2Z4",
    incorporationDate: "2020-01-15",
    legalName: "Kumar Trading Co"
  }
];

export const MOCK_UDYAM_RECORDS: UdyamRecord[] = [
  {
    udyamNumber: "UDYAM-MH-01-0012345",
    incorporationDate: "2019-03-20",
    enterpriseType: "Micro"
  },
  {
    udyamNumber: "UDYAM-MH-01-0098765",
    incorporationDate: "2021-07-10",
    enterpriseType: "Small"
  }
];
