import {NextResponse} from "next/server";
import {isAdmin} from "@/lib/admin-session";
import {supabaseAdmin} from "@/lib/supabase/server";
export async function PATCH(req:Request){
 if(!await isAdmin())return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const {id,status}=await req.json();if(!["new","contacted","booked","rejected"].includes(status))return NextResponse.json({error:"Invalid status"},{status:400});const {error}=await supabaseAdmin().from("enquiries").update({status}).eq("id",id);if(error)throw error;return NextResponse.json({ok:true});}catch{return NextResponse.json({error:"Update failed"},{status:503});}
}
