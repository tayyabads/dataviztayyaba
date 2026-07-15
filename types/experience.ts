/**
 * A single role in the reverse-chronological career timeline.
 */
export interface Experience {
  role: string;
  company: string;
  location: string;
  dateRange: string;
  summary: string;
  highlights: string[];
  technologies?: string[];
}
