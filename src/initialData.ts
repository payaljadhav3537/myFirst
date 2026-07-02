import { Ticket, User, Activity } from "./types";

export const initialTickets: Ticket[] = [
  {
    id: "1042",
    subject: "Unable to access dashboard",
    description: "I am trying to log into the admin portal but I keep getting redirected to the login page with a 403 Forbidden error. I was able to access it yesterday.",
    requesterName: "John Doe",
    requesterEmail: "john.doe@acme.com",
    requesterCompany: "Acme Corp",
    requesterPlan: "Enterprise",
    requesterPastTickets: 4,
    priority: "high",
    status: "open",
    assignedTo: "Sarah Smith",
    updatedAt: "2m ago",
    createdAt: "1 hour ago",
    attachments: [],
    thread: [
      {
        id: "msg1",
        sender: "customer",
        senderName: "John Doe",
        timestamp: "1 hour ago",
        content: "Hi Support, I am trying to log into the admin portal but I keep getting redirected to the login page with a 403 Forbidden error. I was able to access it yesterday. Please help, we have an active deployment cycle today."
      }
    ]
  },
  {
    id: "1041",
    subject: "Billing cycle discrepancy",
    description: "Our invoice shows 15 active users but we only have 12 active seats in our dashboard. We need a credit or correction on our credit card billing.",
    requesterName: "Alice Chen",
    requesterEmail: "alice.chen@techcorp.io",
    requesterCompany: "TechCorp",
    requesterPlan: "Growth",
    requesterPastTickets: 2,
    requesterAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    priority: "medium",
    status: "open",
    assignedTo: "Unassigned",
    updatedAt: "1h ago",
    createdAt: "2 hours ago",
    attachments: [],
    thread: [
      {
        id: "msg1",
        sender: "customer",
        senderName: "Alice Chen",
        timestamp: "2 hours ago",
        content: "Hello, our latest invoice lists 15 active users. However, in our billing settings page, it says we only have 12 active seats. Can someone audit this discrepancy and adjust our billing? Thanks!"
      }
    ]
  },
  {
    id: "1040",
    subject: "Feature request: Dark mode",
    description: "Our support agents work late shifts and the bright white interface is causing eye strain. A dark mode would be highly appreciated.",
    requesterName: "Bob Wilson",
    requesterEmail: "bob.w@designstudio.com",
    requesterCompany: "Design Studio",
    requesterPlan: "Standard",
    requesterPastTickets: 1,
    priority: "low",
    status: "pending",
    assignedTo: "Design Team",
    updatedAt: "Yesterday",
    createdAt: "1 day ago",
    attachments: [],
    thread: [
      {
        id: "msg1",
        sender: "customer",
        senderName: "Bob Wilson",
        timestamp: "1 day ago",
        content: "Our support agents work late shifts and the bright white interface is causing eye strain. A dark mode would be highly appreciated. Is this on your product roadmap?"
      }
    ]
  },
  {
    id: "1024",
    subject: "Cannot access billing portal",
    description: "I've been trying to download our monthly invoice from the billing portal for the last hour, but I keep getting a 500 Internal Server Error after logging in.",
    requesterName: "Sarah Jenkins",
    requesterEmail: "sarah@acmecorp.com",
    requesterCompany: "Acme Corp",
    requesterPlan: "Enterprise",
    requesterPastTickets: 12,
    requesterAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
    priority: "high",
    status: "in-progress",
    assignedTo: "Current User (You)",
    updatedAt: "2h ago",
    createdAt: "2 hours ago",
    attachments: [
      {
        name: "Invoice_Oct2023.pdf",
        size: "2.4 MB",
        mimeType: "application/pdf"
      }
    ],
    thread: [
      {
        id: "t1_m1",
        sender: "customer",
        senderName: "Sarah Jenkins",
        senderAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150",
        timestamp: "Today at 9:42 AM",
        content: "Hi Support,\n\nI've been trying to download our monthly invoice from the billing portal for the last hour, but I keep getting a 500 Internal Server Error after logging in. Can someone look into this urgently? We need this for our end-of-month reconciliation.\n\nThanks,\nSarah"
      },
      {
        id: "t1_m2",
        sender: "bot",
        senderName: "System Bot",
        timestamp: "Today at 9:45 AM",
        content: "Automated check indicates user account is active, but the billing microservice (us-east-1) is experiencing elevated latency. Escalating to Level 2.",
        isInternal: true
      },
      {
        id: "t1_m3",
        sender: "agent",
        senderName: "You",
        timestamp: "Today at 10:15 AM",
        content: "Hi Sarah,\n\nI apologize for the inconvenience. We are currently experiencing a brief outage with our billing portal service in your region. Our engineering team is actively working on a fix.\n\nIn the meantime, I have securely attached your latest invoice to this ticket.\n\nBest,\nHelpDesk Team"
      }
    ]
  },
  {
    id: "1015",
    subject: "Integrations page does not load",
    description: "Whenever I click on the Slack or Salesforce integration buttons, the page hangs indefinitely on a loading spinner.",
    requesterName: "Marcus Vance",
    requesterEmail: "m.vance@integrationlab.org",
    requesterCompany: "Integration Lab",
    requesterPlan: "Enterprise",
    requesterPastTickets: 7,
    priority: "medium",
    status: "resolved",
    assignedTo: "Sarah Smith",
    updatedAt: "3 days ago",
    createdAt: "4 days ago",
    attachments: [],
    thread: [
      {
        id: "msg1",
        sender: "customer",
        senderName: "Marcus Vance",
        timestamp: "4 days ago",
        content: "Whenever I click on the Slack or Salesforce integration buttons, the page hangs indefinitely on a loading spinner."
      },
      {
        id: "msg2",
        sender: "agent",
        senderName: "Sarah Smith",
        timestamp: "3 days ago",
        content: "Hello Marcus, we identified a deadlock in the OAuth callback handler which was causing the page to hang. This has been patched. Please hard refresh your browser and try again!"
      }
    ]
  },
  {
    id: "1012",
    subject: "API Rate limits reached repeatedly",
    description: "We are getting HTTP 429 Too Many Requests errors even though we are well below our Tier 3 pricing rate limits.",
    requesterName: "Elena Rostova",
    requesterEmail: "elena@datastax.co",
    requesterCompany: "DataStax Co",
    requesterPlan: "Enterprise Pro",
    requesterPastTickets: 15,
    priority: "urgent",
    status: "resolved",
    assignedTo: "Engineering Core",
    updatedAt: "5 days ago",
    createdAt: "6 days ago",
    attachments: [],
    thread: [
      {
        id: "msg1",
        sender: "customer",
        senderName: "Elena Rostova",
        timestamp: "6 days ago",
        content: "We are getting HTTP 429 Too Many Requests errors even though we are well below our Tier 3 pricing rate limits. Our cron job runs at 100 req/sec and our limit is 500."
      },
      {
        id: "msg2",
        sender: "agent",
        senderName: "You",
        timestamp: "5 days ago",
        content: "Hi Elena, our Redis rate-limiting cluster was failing over to a secondary node which temporarily reset active counters to 1-second default buckets. We have scaled the Redis instances and the rate limits have returned to normal."
      }
    ]
  }
];

export const initialUsers: User[] = [
  {
    id: "usr1",
    name: "Sarah Anderson",
    email: "sarah.a@enterprise.com",
    role: "Admin",
    status: "Active",
    lastActive: "2 mins ago"
  },
  {
    id: "usr2",
    name: "David Chen",
    email: "david.c@enterprise.com",
    role: "Agent",
    status: "Active",
    lastActive: "1 hour ago",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
  },
  {
    id: "usr3",
    name: "Maria Rodriguez",
    email: "m.rodriguez@enterprise.com",
    role: "Employee",
    status: "Inactive",
    lastActive: "Oct 12, 2023"
  },
  {
    id: "usr4",
    name: "Sarah Smith",
    email: "sarah.smith@enterprise.com",
    role: "Agent",
    status: "Active",
    lastActive: "Just now"
  },
  {
    id: "usr5",
    name: "Alex Patel",
    email: "alex.p@enterprise.com",
    role: "Employee",
    status: "Active",
    lastActive: "3 hours ago"
  }
];

export const initialActivities: Activity[] = [
  {
    id: "act1",
    user: "Sarah J.",
    action: "commented on",
    ticketId: "#1042",
    details: '"I\'ve restarted the server but the issue persists."',
    timestamp: "10 mins ago",
    type: "comment"
  },
  {
    id: "act2",
    user: "Mike R.",
    action: "resolved",
    ticketId: "#1015",
    timestamp: "1 hour ago",
    type: "resolve"
  },
  {
    id: "act3",
    user: "System",
    action: "assigned",
    ticketId: "#1024",
    details: "to you",
    timestamp: "2 hours ago",
    type: "assignment"
  },
  {
    id: "act4",
    user: "John Doe",
    action: "escalated",
    ticketId: "#1042",
    timestamp: "Yesterday",
    type: "escalation"
  }
];
