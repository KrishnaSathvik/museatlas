import { PageSchema } from "@/components/seo/PageSchema";
import type { Metadata } from "next";
import { UpdatesPage } from "@/components/explore/UpdatesPage";
import { pageMetadata } from "@/lib/site";

const base = pageMetadata("/updates");
export const metadata: Metadata = {
  ...base,
  alternates: { ...base.alternates, types: { "application/rss+xml": [{ url: "/updates/feed.xml", title: "Muse Atlas — Meta Muse updates" }] } },
};

export default function Page() {
  return <><PageSchema path="/updates"/><UpdatesPage/></>;
}
