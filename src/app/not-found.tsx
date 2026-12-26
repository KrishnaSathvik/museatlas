import { ArrowIcon } from "@/components/ui/ArrowIcon";
import Link from "next/link";
import { PageIntro } from "@/components/guide/Visuals";

export default function NotFound() {
  return <main id="main" className="guide container-wide">
    <PageIntro title="This page isn’t here.">The address may have changed. Go back to the home page or browse everything called Muse.</PageIntro>
    <div className="actions"><Link className="primary-link" href="/">Go to the home page</Link><Link className="text-link" href="/explore">Browse Muse <ArrowIcon/></Link></div>
  </main>;
}
