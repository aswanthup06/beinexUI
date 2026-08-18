import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Users,
} from "lucide-react";

export interface Stat {
  label: string;
  value: string;
  description: string;
  trend?: string;
  icon: LucideIcon;
}

export interface User {
  id: string;
  name: string;
  initials: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  health: "On track" | "At risk" | "Blocked" | "Completed";
  team: User[];
  tasks: string[];
}

export interface AcceptanceCriteria {
  id: string;
  text: string;
  completed: boolean;
}

export interface Comment {
  id: string;
  user: string;
  initials: string;
  time: string;
  text: string;
}

export interface Task {
  id: string;
  title: string;
  type: string;
  description: string;
  projectId: string;
  project: string;
  status: "Todo" | "In progress" | "At risk" | "Blocked" | "Completed";
  assignee: User;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  dependencies: number;
  estimate: string;
  acceptanceCriteria: AcceptanceCriteria[];
  comments: Comment[];
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  project: string;
  taskId: string;
}

export const stats: Stat[] = [
  {
    label: "Active projects",
    value: "8",
    description: "2 more than last month",
    trend: "+2",
    icon: ArrowUpRight,
  },
  {
    label: "Tasks completed",
    value: "64%",
    description: "Across all active projects",
    trend: "+8%",
    icon: CheckCircle2,
  },
  {
    label: "At-risk work",
    value: "5",
    description: "Requires attention",
    icon: AlertTriangle,
  },
  {
    label: "Team capacity",
    value: "82%",
    description: "Current team utilization",
    trend: "+5%",
    icon: Users,
  },
];

export const projects: Project[] = [
  {
    id: "website-project",
    name: "Website Project",
    description: "Company website redesign and development.",
    progress: 82,
    health: "On track",
    team: [
      {
        id: "user-1",
        name: "Alex Morgan",
        initials: "AM",
      },
      {
        id: "user-2",
        name: "Sarah Wilson",
        initials: "SW",
      },
    ],
    tasks: ["task-142", "task-143"],
  },

  {
    id: "mobile-application",
    name: "Mobile Application",
    description: "New mobile experience for customers.",
    progress: 64,
    health: "At risk",
    team: [
      {
        id: "user-3",
        name: "David Miller",
        initials: "DM",
      },
      {
        id: "user-4",
        name: "Emily Davis",
        initials: "ED",
      },
    ],
    tasks: ["task-144"],
  },

  {
    id: "brand-campaign",
    name: "Brand Campaign",
    description: "Q3 brand awareness campaign.",
    progress: 48,
    health: "On track",
    team: [
      {
        id: "user-5",
        name: "Michael Brown",
        initials: "MB",
      },
    ],
    tasks: ["task-145"],
  },

  {
    id: "research-initiative",
    name: "Research Initiative",
    description: "Product research and discovery.",
    progress: 31,
    health: "Blocked",
    team: [
      {
        id: "user-6",
        name: "Jessica Lee",
        initials: "JL",
      },
    ],
    tasks: ["task-146"],
  },
];

export const tasks: Task[] = [
  {
    id: "task-142",
    title: "Build modular content blocks",
    type: "Development",
    description:
      "Create a reusable set of modular content blocks for the new website. The blocks should support different content types while maintaining consistent spacing, responsive behaviour, and accessibility.",
    projectId: "website-project",
    project: "Website Project",
    status: "In progress",

    assignee: {
      id: "user-1",
      name: "Alex Morgan",
      initials: "AM",
    },

    dueDate: "16 August 2026",
    priority: "High",
    dependencies: 2,
    estimate: "3 days",

    acceptanceCriteria: [
      {
        id: "criteria-1",
        text: "Create reusable content block components",
        completed: true,
      },
      {
        id: "criteria-2",
        text: "Support responsive layouts",
        completed: false,
      },
      {
        id: "criteria-3",
        text: "Complete accessibility review",
        completed: false,
      },
    ],

    comments: [
      {
        id: "comment-1",
        user: "Sarah Wilson",
        initials: "SW",
        time: "35 minutes ago",
        text: "The content structure looks good. Please make sure the blocks work well on smaller screens.",
      },
      {
        id: "comment-2",
        user: "Alex Morgan",
        initials: "AM",
        time: "18 minutes ago",
        text: "Responsive behaviour is in progress. I will update the checklist once completed.",
      },
    ],
  },

  {
    id: "task-143",
    title: "Accessibility review",
    type: "Review",
    description:
      "Review the website experience against the accessibility requirements and identify any remaining issues.",
    projectId: "website-project",
    project: "Website Project",
    status: "Todo",

    assignee: {
      id: "user-2",
      name: "Sarah Wilson",
      initials: "SW",
    },

    dueDate: "19 August 2026",
    priority: "Medium",
    dependencies: 0,
    estimate: "1 day",

    acceptanceCriteria: [
      {
        id: "criteria-4",
        text: "Review keyboard navigation",
        completed: false,
      },
      {
        id: "criteria-5",
        text: "Review colour contrast",
        completed: false,
      },
      {
        id: "criteria-6",
        text: "Check screen reader behaviour",
        completed: false,
      },
    ],

    comments: [],
  },

  {
    id: "task-144",
    title: "Resolve mobile navigation issues",
    type: "Development",
    description:
      "Fix navigation issues affecting the mobile application experience.",
    projectId: "mobile-application",
    project: "Mobile Application",
    status: "At risk",

    assignee: {
      id: "user-3",
      name: "David Miller",
      initials: "DM",
    },

    dueDate: "18 August 2026",
    priority: "High",
    dependencies: 1,
    estimate: "2 days",

    acceptanceCriteria: [
      {
        id: "criteria-7",
        text: "Fix navigation state",
        completed: true,
      },
      {
        id: "criteria-8",
        text: "Test mobile breakpoints",
        completed: false,
      },
    ],

    comments: [
      {
        id: "comment-3",
        user: "Emily Davis",
        initials: "ED",
        time: "1 hour ago",
        text: "This is currently blocking the next mobile release.",
      },
    ],
  },

  {
    id: "task-145",
    title: "Update campaign landing page",
    type: "Design",
    description:
      "Update the campaign landing page with the latest messaging and visual assets.",
    projectId: "brand-campaign",
    project: "Brand Campaign",
    status: "In progress",

    assignee: {
      id: "user-5",
      name: "Michael Brown",
      initials: "MB",
    },

    dueDate: "21 August 2026",
    priority: "Medium",
    dependencies: 0,
    estimate: "2 days",

    acceptanceCriteria: [
      {
        id: "criteria-9",
        text: "Update campaign messaging",
        completed: true,
      },
      {
        id: "criteria-10",
        text: "Add final visual assets",
        completed: false,
      },
    ],

    comments: [],
  },

  {
    id: "task-146",
    title: "Complete research findings",
    type: "Research",
    description:
      "Consolidate research findings and prepare the final recommendations.",
    projectId: "research-initiative",
    project: "Research Initiative",
    status: "Blocked",

    assignee: {
      id: "user-6",
      name: "Jessica Lee",
      initials: "JL",
    },

    dueDate: "24 August 2026",
    priority: "Low",
    dependencies: 3,
    estimate: "4 days",

    acceptanceCriteria: [
      {
        id: "criteria-11",
        text: "Consolidate interview findings",
        completed: true,
      },
      {
        id: "criteria-12",
        text: "Prepare recommendations",
        completed: false,
      },
    ],

    comments: [],
  },
];

export const activities: Activity[] = [
  {
    id: "activity-1",
    title: "Task completed",
    time: "12 minutes ago",
    project: "Website Project",
    taskId: "task-143",
  },
  {
    id: "activity-2",
    title: "User mentioned in comment",
    time: "38 minutes ago",
    project: "Mobile Application",
    taskId: "task-144",
  },
  {
    id: "activity-3",
    title: "Due date changed",
    time: "1 hour ago",
    project: "Brand Campaign",
    taskId: "task-145",
  },
];