import { notFound } from "next/navigation";
import { catalog, getEntry } from "@/data/catalog";
import { ModelDetail } from "@/components/models/ModelDetail";
import { pageMetadata } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return catalog.map(p=>({slug:p.slug})); }
export async function generateMetadata({params}:Props) { const {slug}=await params; if (!getEntry(slug)) notFound(); return pageMetadata(`/explore/${slug}`); }
export default async function ProductPage({params}:Props) { const {slug}=await params; const product=getEntry(slug); if(!product)notFound(); return <ModelDetail model={product}/>; }
