import { env } from "cloudflare:workers";

const COOKIE_NAME = "tm16_admin";

function getPassword(){
  return (env as unknown as {ADMIN_PASSWORD?:string}).ADMIN_PASSWORD ?? "";
}

async function digest(value:string){
  const data=new TextEncoder().encode(value);
  const hash=await crypto.subtle.digest("SHA-256",data);
  return [...new Uint8Array(hash)].map(byte=>byte.toString(16).padStart(2,"0")).join("");
}

export async function validPassword(candidate:string){
  const expected=getPassword();
  if(!expected || candidate.length!==expected.length) return false;
  let diff=0;
  for(let index=0;index<expected.length;index++) diff|=candidate.charCodeAt(index)^expected.charCodeAt(index);
  return diff===0;
}

export async function sessionToken(){return digest(`${getPassword()}::type-match-16-admin-v1`);}

export async function isAdminRequest(request:Request){
  const cookie=request.headers.get("cookie") ?? "";
  const token=cookie.split(";").map(part=>part.trim()).find(part=>part.startsWith(`${COOKIE_NAME}=`))?.slice(COOKIE_NAME.length+1);
  return Boolean(token) && token===await sessionToken();
}

export async function adminCookie(){
  return `${COOKIE_NAME}=${await sessionToken()}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=28800`;
}

export function clearAdminCookie(){return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;}
