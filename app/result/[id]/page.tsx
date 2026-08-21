import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResultView from "../../../components/ResultView";
import { PROFILES, type AxisTotals } from "../../../lib/mbti";
import { getStoredResult } from "../../../lib/results-db";

export const dynamic="force-dynamic";

async function load(id:string){if(!/^[a-f0-9]{20}$/.test(id)) return null;return getStoredResult(id);}

export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
  const {id}=await params;const row=await load(id);
  if(!row) return {title:"결과를 찾을 수 없어요 | TYPE MATCH 16",openGraph:{images:[]},twitter:{images:[]}};
  const profile=PROFILES[row.ideal_type];
  return {title:`${row.my_type}의 이상형은 ${row.ideal_type} | TYPE MATCH 16`,description:`${row.my_type}에게 추천된 '${profile.name}' 결과를 확인해보세요.`,openGraph:{title:`${row.my_type} × ${row.ideal_type} | TYPE MATCH 16`,description:profile.summary,images:[]},twitter:{card:"summary",title:`${row.my_type} × ${row.ideal_type}`,description:profile.summary,images:[]}};
}

export default async function SharedResultPage({params}:{params:Promise<{id:string}>}){
  const {id}=await params;const row=await load(id);if(!row) notFound();
  return <ResultView myType={row.my_type} idealType={row.ideal_type} axes={JSON.parse(row.axes) as AxisTotals} createdAt={row.created_at}/>;
}
