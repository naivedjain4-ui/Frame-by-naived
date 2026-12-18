import {notFound} from "next/navigation";
import {supabaseAdmin} from "@/lib/supabase/server";
export default async function CustomPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;let page:any=null;
 try{const {data}=await supabaseAdmin().from("site_pages").select("title,content").eq("slug",slug).eq("published",true).single();page=data;}catch{}
 if(!page)notFound();
 return <main className="min-h-screen bg-[#f5f0e8]"><header className="bg-[#101014] p-6 md:px-12"><a href="/"><img src="/frame-by-naived-logo.png" className="w-36" alt="Frame By Naived"/></a></header><article className="max-w-3xl mx-auto px-6 py-20"><p className="eyebrow text-[#9b8054]">FRAME BY NAIVED / STUDIO JOURNAL</p><h1 className="serif text-6xl mt-5">{page.title}</h1><div className="mt-10 leading-8 whitespace-pre-wrap">{page.content}</div><a href="/" className="button-line mt-12">← BACK TO HOME</a></article></main>
}
