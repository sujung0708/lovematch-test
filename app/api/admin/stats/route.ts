import { isAdminRequest } from "../../../../lib/admin-auth";
import { ensureResultsSchema, getD1 } from "../../../../lib/results-db";

type CountRow={type:string;count:number};

export async function GET(request:Request){
  if(!await isAdminRequest(request)) return Response.json({error:"unauthorized"},{status:401});
  await ensureResultsSchema();
  const db=getD1();
  const questionQueries=Array.from({length:7},(_,index)=>db.prepare(`SELECT CAST(json_extract(answers, '$[${index}]') AS INTEGER) AS choice, COUNT(*) AS count FROM test_results GROUP BY choice ORDER BY choice`));
  const [totalResult,myTypes,idealTypes,pairs,daily,recent,...questionResults]=await db.batch([
    db.prepare("SELECT COUNT(*) AS total FROM test_results"),
    db.prepare("SELECT my_type AS type, COUNT(*) AS count FROM test_results GROUP BY my_type ORDER BY count DESC, type"),
    db.prepare("SELECT ideal_type AS type, COUNT(*) AS count FROM test_results GROUP BY ideal_type ORDER BY count DESC, type"),
    db.prepare("SELECT my_type, ideal_type, COUNT(*) AS count FROM test_results GROUP BY my_type,ideal_type ORDER BY count DESC,my_type LIMIT 12"),
    db.prepare("SELECT date(created_at/1000,'unixepoch') AS day, COUNT(*) AS count FROM test_results WHERE created_at >= ? GROUP BY day ORDER BY day").bind(Date.now()-13*86400000),
    db.prepare("SELECT id,my_type,ideal_type,created_at FROM test_results ORDER BY created_at DESC LIMIT 40"),
    ...questionQueries,
  ]);
  const total=Number((totalResult.results[0] as {total?:number}|undefined)?.total ?? 0);
  return Response.json({
    total,
    myTypes:myTypes.results as unknown as CountRow[],
    idealTypes:idealTypes.results as unknown as CountRow[],
    pairs:pairs.results,
    daily:daily.results,
    recent:recent.results,
    questions:questionResults.map((result:{results:unknown[]})=>result.results),
  },{headers:{"cache-control":"no-store"}});
}
