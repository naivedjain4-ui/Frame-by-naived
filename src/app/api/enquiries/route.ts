import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";
const schema=z.object({
 name:z.string().trim().min(2).max(100),
 phone:z.string().trim().min(8).max(20).regex(/^[0-9+() -]+$/),
 email:z.union([z.string().email().max(254),z.literal("")]).optional(),
 event_type:z.enum(["Wedding","Pre-Wedding","Engagement","Reception","Other"]),
 event_date:z.string().min(8).max(30),
 location:z.string().trim().min(2).max(160),
 services:z.string().max(1000).optional().default(""),
 message:z.string().max(3000).optional().default("")
});
export async function POST(req:Request){
 try{
  const body=await req.json(); const parsed=schema.safeParse(body);
  if(!parsed.success)return NextResponse.json({error:"Please check the form fields and try again."},{status:400});
  const db=supabaseAdmin();
  const {error}=await db.from("enquiries").insert({...parsed.data,email:parsed.data.email||null,status:"new"});
  if(error){console.error("Enquiry insert failed",error);return NextResponse.json({error:"We couldn't save your enquiry right now. Please contact us on WhatsApp."},{status:503});}

  let whatsappNotified=false;
  const token=process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneId=process.env.WHATSAPP_PHONE_NUMBER_ID;
  if(token&&phoneId){
   const summary=`New Frame By Naived website enquiry\nName: ${parsed.data.name}\nPhone: ${parsed.data.phone}\nEvent: ${parsed.data.event_type}\nDate: ${parsed.data.event_date}\nLocation: ${parsed.data.location}\nServices: ${parsed.data.services||"—"}\nMessage: ${parsed.data.message||"—"}`;
   const recipients=["919201909118","919691431971"];
   const results=await Promise.all(recipients.map(to=>fetch(`https://graph.facebook.com/v21.0/${phoneId}/messages`,{method:"POST",headers:{"Authorization":`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({messaging_product:"whatsapp",to,type:"text",text:{body:summary}})})));
   whatsappNotified=results.every(r=>r.ok);
  }
  return NextResponse.json({ok:true,whatsappNotified},{status:201});
 }catch(e){console.error(e);return NextResponse.json({error:"Service unavailable. Please try WhatsApp instead."},{status:503});}
}
