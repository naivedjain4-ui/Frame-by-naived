import {NextResponse} from "next/server";
import {isAdmin} from "@/lib/admin-session";
import {supabaseAdmin} from "@/lib/supabase/server";
export async function POST(req:Request){
 if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const {title,slug,content}=await req.json();if(typeof title!=="string"||title.trim().length<2||typeof slug!=="string"||!/^[a-z0-9-]{2,60}$/.test(slug)||typeof content!=="string"||content.trim().length<1)return NextResponse.json({error:"Enter a title, valid URL slug and page content."},{status:400});const {data,error}=await supabaseAdmin().from("site_pages").insert({title:title.trim().slice(0,100),slug,content,published:true}).select().single();if(error)throw error;return NextResponse.json({page:data});}
 catch{return NextResponse.json({error:"Page could not be saved. Check the site_pages SQL table."},{status:503});}
}
