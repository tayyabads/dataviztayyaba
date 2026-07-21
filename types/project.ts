/**
 * A single project/case study, structured around STAR
 * (Situation, Task, Action, Result) so every entry is written
 * as a narrative, not just a feature list.
 */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  tools: string[];
  visual: "bar" | "donut" | "area" | "network";
  situation: string;
  task: string;
  action: string;
  result: string;
  coverImage?: string;
  gallery?: { src: string; caption: string }[];
  notebookHref?: string;
  repoUrl?: string;
  href?: string;
}
