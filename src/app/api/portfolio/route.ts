import {NextResponse} from "next/server";
import {supabaseAdmin} from "@/lib/supabase/server";
export async function GET(){
 try{const {data,error}=await supabaseAdmin().from("portfolio_items").select("id,title,category,media_url,media_type").eq("published",true).order("created_at",{ascending:false});if(error)throw error;return NextResponse.json({items:data||[]});}
 catch{return NextResponse.json({items:[]});}
}
