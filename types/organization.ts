import { Product } from "./reference";

export type MemberRole = "admin" | "member" | "owner";

export interface OrganizationRequest {
  id?: string;
  name: string;
  email: string;
  phone: string;
  description?: string;
  address: string;
}

export interface Organization {
  id: string;
  name: string;
  role: string;
  phone_number: string;
  email: string;
  address: string;
  description: string | null;
  logo_url: string | null;
  members_count: number;
  clients_count: number;
  owner: User;
  members: OrgMember[];
  products: Product[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}
export interface OrgMember {
  id: string;
  organization_id?: string;
  user: User;
  role: MemberRole;
}

export interface OrgMemberRequest {
  role: MemberRole;
  email: string;
}

export interface UploadOrganizationLogo {
  logo_url?: string;
}

export interface AddMemberPayload {
  organization_id?: string;
  email: string;
  role: MemberRole;
}
