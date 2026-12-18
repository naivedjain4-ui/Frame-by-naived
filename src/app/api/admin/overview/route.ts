import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-session";
import { supabaseAdmin } from "@/lib/supabase/server";
export async function GET(){
 if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 try{
  const db=supabaseAdmin();
  const [enquiries,visits,portfolio]=await Promise.all([
   db.from("enquiries").select("*").order("created_at",{ascending:false}).limit(200),
   db.from("site_visits").select("id,visited_at,path").order("visited_at",{ascending:false}).limit(1000),
   db.from("portfolio_items").select("*").order("created_at",{ascending:false})
  ]);
  if(enquiries.error)throw enquiries.error;
  return NextResponse.json({enquiries:enquiries.data||[],visits:visits.data||[],portfolio:portfolio.data||[]});
 }catch(e){return NextResponse.json({error:"Could not load dashboard. Check Supabase setup and SQL schema."},{status:503});}
}
