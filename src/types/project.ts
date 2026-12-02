export interface ProjectRepoLink {
  label: string;
  url: string;
  isPlaceholder?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  repos: ProjectRepoLink[];
  liveUrl?: string;
  isLivePlaceholder?: boolean;
}
