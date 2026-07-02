export type TicketStatus = "open" | "pending" | "in-progress" | "resolved";
export type TicketPriority = "low" | "medium" | "high" | "urgent";
export type MessageSender = "customer" | "agent" | "bot";

export interface Message {
  id: string;
  sender: MessageSender;
  senderName: string;
  senderAvatar?: string;
  timestamp: string;
  content: string;
  isInternal?: boolean;
}

export interface Attachment {
  name: string;
  size: string;
  mimeType: string;
}

export interface Ticket {
  id: string; // e.g. "1042"
  subject: string;
  description: string;
  requesterName: string;
  requesterEmail: string;
  requesterCompany?: string;
  requesterPlan?: string;
  requesterAvatar?: string;
  requesterPastTickets?: number;
  priority: TicketPriority;
  status: TicketStatus;
  assignedTo: string;
  updatedAt: string;
  createdAt: string;
  thread: Message[];
  attachments: Attachment[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Agent" | "Employee";
  status: "Active" | "Inactive";
  lastActive: string;
  avatarUrl?: string;
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  ticketId: string;
  details?: string;
  timestamp: string;
  type: "comment" | "resolve" | "assignment" | "escalation";
}
