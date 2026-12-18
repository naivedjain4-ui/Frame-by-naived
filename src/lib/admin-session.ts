import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
const COOKIE="fbn_admin";
function signature(value:string){return createHmac("sha256",process.env.ADMIN_SESSION_SECRET||"change-this-secret-before-deploy").update(value).digest("hex");}
export function makeAdminToken(){const value=`admin:${Date.now()}`;return `${value}.${signature(value)}`;}
export async function isAdmin(){const store=await cookies();const token=store.get(COOKIE)?.value||"";const split=token.lastIndexOf(".");if(split<0)return false;const value=token.slice(0,split),sig=token.slice(split+1);const expected=signature(value);try{return timingSafeEqual(Buffer.from(sig),Buffer.from(expected))&&value.startsWith("admin:")&&(Date.now()-Number(value.slice(6)))<12*60*60*1000;}catch{return false;}}
export const adminCookieName=COOKIE;
