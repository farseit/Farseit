import { gql } from "@/lib/api";
import TestimonialsView from "./TestimonialsView";

async function getFeedbacks() {
  try {
    const d = await gql(`query { clientFeedbacks }`, undefined, { revalidate: 60 });
    return Array.isArray(d?.clientFeedbacks) ? d.clientFeedbacks : [];
  } catch {
    return [];
  }
}

export default async function Testimonials() {
  const items = await getFeedbacks();
  if (!items.length) return null;
  return <TestimonialsView items={items} />;
}