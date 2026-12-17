import { gql } from "@/lib/api";
import ProjectsView from "./ProjectsView";

async function getProjects() {
  try {
    const d = await gql(`query { showcaseProjects }`, undefined, { revalidate: 60 });
    return Array.isArray(d?.showcaseProjects) ? d.showcaseProjects : [];
  } catch {
    return [];
  }
}

export default async function Projects() {
  const items = await getProjects();
  // kono project na thakle section hide, kintu Navbar-er "Work" link jeno bhenge na jay
  if (!items.length) return <div id="work" />;
  return <ProjectsView items={items} />;
}