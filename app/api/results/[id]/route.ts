import { getStoredResult } from "../../../../lib/results-db";

export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
  const {id}=await params;
  if(!/^[a-f0-9]{20}$/.test(id)) return Response.json({error:"not found"},{status:404});
  const row=await getStoredResult(id);
  if(!row) return Response.json({error:"not found"},{status:404});
  return Response.json({
    id:row.id,myType:row.my_type,idealType:row.ideal_type,
    answers:JSON.parse(row.answers),axes:JSON.parse(row.axes),createdAt:row.created_at,
  },{headers:{"cache-control":"public, max-age=60, s-maxage=300"}});
}
