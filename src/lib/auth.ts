import {SignJWT,jwtVerify} from "jose";
import {cookies} from "next/headers";
const secret=()=>new TextEncoder().encode(process.env.SESSION_SECRET||"replace-this-session-secret-before-deploy");
export async function createSession(email:string){const token=await new SignJWT({email}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret());cookies().set("mk_admin",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:28800});}
export async function currentAdmin(){try{const token=cookies().get("mk_admin")?.value;if(!token)return null;const {payload}=await jwtVerify(token,secret());return {email:String(payload.email||"")};}catch{return null;}}
export function clearSession(){cookies().set("mk_admin","",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:0});}
