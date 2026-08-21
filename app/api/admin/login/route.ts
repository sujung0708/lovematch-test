import { adminCookie, validPassword } from "../../../../lib/admin-auth";

export async function POST(request:Request){
  const body=await request.json().catch(()=>({})) as {password?:unknown};
  const password=typeof body.password==="string"?body.password:"";
  if(!await validPassword(password)) return Response.json({error:"비밀번호가 맞지 않습니다."},{status:401});
  return Response.json({ok:true},{headers:{"set-cookie":await adminCookie(),"cache-control":"no-store"}});
}
