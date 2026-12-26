import Link from "next/link";
import Image from "next/image";
import { FooterLinks } from "./FooterLinks";
import { primarySources } from "@/data/security-updates";

export function Footer() {
  return <footer className="site-footer" id="sources"><div className="container-wide footer-compact">
    <div><Link href="/" className="brand-lockup font-display font-bold text-lg"><Image src="/brand/muse-icon.png" alt="" width={48} height={48} className="brand-icon" /><span>Muse Atlas</span></Link><p>An independent guide. Not made by Meta.</p></div>
    <FooterLinks sources={primarySources}/>
  </div></footer>;
}
