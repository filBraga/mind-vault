export type LinkItem = {
  name: string;
  url?: string;
  nestedLinks?: LinkItem[];
  disableUrl?: boolean;
};

export type Item = {
  id: string; // uuid
  domain: string;
  subdomain: string;
  workspace: string;
  description: string;
  status: Status;
  lastActivity: Date;
  deleted?: boolean;
  links: Array<LinkItem>;
  posts?: Array<{
    id: string; // uuid
    content: string;
    picturePath?: string; // 👈 local file path, e.g. "./uploads/post-1.jpg"
  }>;
};

export enum Status {
  "Doing",
  "Done",
  "Impediment",
}
