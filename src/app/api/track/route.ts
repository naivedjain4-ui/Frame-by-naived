import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
export async function POST(req:Request){
 try{const body=await req.json();const path=typeof body.path==="string"?body.path.slice(0,180):"/";await supabaseAdmin().from("site_visits").insert({path});return NextResponse.json({ok:true});}
 catch{return NextResponse.json({ok:false},{status:503});}
}
