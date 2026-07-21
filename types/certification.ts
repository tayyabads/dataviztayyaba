export interface Certification {
  slug: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  fileHref: string;
  verifyHref?: string;
}
