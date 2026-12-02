export type Category = {
  id: string;
  label: string;
};

export type Gig = {
  title: string;
  category: string;
  where: string;
  time: string;
  description: string;
};

export type NavItem = {
  href: string;
  label: string;
};

export type ButtonVariant = "primary" | "ghost" | "outline";

export type ButtonSize = "default" | "small";
