import { NextResponse } from "next/server";
import { makeAdminToken,adminCookieName } from "@/lib/admin-session";
export async function POST(req:Request){
 const {passkey}=await req.json().catch(()=>({passkey:""}));
 if(!process.env.ADMIN_PASSKEY||passkey!==process.env.ADMIN_PASSKEY)return NextResponse.json({error:"Incorrect passkey."},{status:401});
 const res=NextResponse.json({ok:true});
 res.cookies.set(adminCookieName,makeAdminToken(),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:43200});
 return res;
}
