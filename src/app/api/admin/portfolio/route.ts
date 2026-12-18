import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-session";
import { supabaseAdmin } from "@/lib/supabase/server";
export async function POST(req:Request){
 if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 try{
  const form=await req.formData();const file=form.get("file");const title=String(form.get("title")||"Untitled story").slice(0,100);const category=String(form.get("category")||"Wedding").slice(0,50);
  if(!(file instanceof File))return NextResponse.json({error:"Choose an image first."},{status:400});
  if(!file.type.startsWith("image/")||file.size>12*1024*1024)return NextResponse.json({error:"Use an image under 12 MB."},{status:400});
  const db=supabaseAdmin();const ext=(file.name.split(".").pop()||"jpg").replace(/[^a-z0-9]/gi,"");const name=`${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const {error:uploadError}=await db.storage.from("portfolio").upload(name,Buffer.from(await file.arrayBuffer()),{contentType:file.type,upsert:false});
  if(uploadError)throw uploadError;
  const {data:{publicUrl}}=db.storage.from("portfolio").getPublicUrl(name);
  const {data,error}=await db.from("portfolio_items").insert({title,category,description:"",media_url:publicUrl,media_type:"image",published:true}).select().single();
  if(error)throw error;return NextResponse.json({item:data});
 }catch{return NextResponse.json({error:"Upload failed. Confirm the portfolio storage bucket and Supabase policies."},{status:503});}
}
export async function PATCH(req:Request){
 if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const {id,published,title}=await req.json();const update:any={};if(typeof published==="boolean")update.published=published;if(typeof title==="string")update.title=title.slice(0,100);const {error}=await supabaseAdmin().from("portfolio_items").update(update).eq("id",id);if(error)throw error;return NextResponse.json({ok:true});}
 catch{return NextResponse.json({error:"Could not update portfolio item."},{status:503});}
}
