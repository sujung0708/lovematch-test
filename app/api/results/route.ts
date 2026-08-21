import { ALL_TYPES, getTotals, QUESTIONS, rankTypes } from "../../../lib/mbti";
import { ensureResultsSchema, getD1 } from "../../../lib/results-db";

export async function POST(request:Request){
  try{
    const payload=await request.json() as {myType?:unknown;answers?:unknown};
    const myType=typeof payload.myType==="string"?payload.myType.toUpperCase():"";
    const answers=Array.isArray(payload.answers)?payload.answers:[];
    const validAnswers=answers.length===QUESTIONS.length&&answers.every(value=>Number.isInteger(value)&&value>=0&&value<=3);
    if(!ALL_TYPES.includes(myType)||!validAnswers) return Response.json({error:"invalid result payload"},{status:400});

    const cleanAnswers=answers as number[];
    const axes=getTotals(cleanAnswers);
    const idealType=rankTypes(myType,cleanAnswers,axes)[0].type;
    const id=crypto.randomUUID().replaceAll("-","").slice(0,20);
    const createdAt=Date.now();
    await ensureResultsSchema();
    await getD1().prepare("INSERT INTO test_results (id,my_type,ideal_type,answers,axes,created_at) VALUES (?,?,?,?,?,?)")
      .bind(id,myType,idealType,JSON.stringify(cleanAnswers),JSON.stringify(axes),createdAt).run();
    return Response.json({id,idealType,url:`/result/${id}`},{status:201,headers:{"cache-control":"no-store"}});
  }catch{
    return Response.json({error:"result could not be saved"},{status:500});
  }
}
