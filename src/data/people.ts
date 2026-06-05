import type { Person } from "@/types";

export const people: Record<string, Person> = {
  sam: { id: "sam", name: "Sam Taylor", initials: "ST", avatarColor: "#7c3aed", avatar: "/dashboard-user-3.png" },
  chris: {
    id: "chris",
    name: "Chris Parker",
    initials: "CP",
    avatarColor: "#0ea5e9",
    avatar: "/dashboard-user-2.png",
  },
  jone: { id: "jone", name: "Jone Doe", initials: "JD", avatarColor: "#f59e0b", avatar: "/dashboard-user-1.png" },
  alex: {
    id: "alex",
    name: "Alex Morgan",
    initials: "AM",
    avatarColor: "#10b981",
    avatar: "/dashboard-user-4.png",
  },
  drew: {
    id: "drew",
    name: "Drew Wilson",
    initials: "DW",
    avatarColor: "#ef4444",
    avatar: "/dashboard-user-5.png",
  },
};

export const currentUser: Person = {
  id: "tim",
  name: "Tim Anderson",
  initials: "TA",
  avatarColor: "#f59e0b",
  avatar: "/dashboard-user-1.png",
};
