import HomeClient from "../HomeClient";
import { getPortfolioContent } from "../../sanity/lib/queries";

// Refresh CMS content often so Studio publishes show up quickly
export const revalidate = 10;

export default async function Home() {
  const content = await getPortfolioContent();
  return <HomeClient content={content} />;
}
