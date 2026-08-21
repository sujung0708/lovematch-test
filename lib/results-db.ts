import { env } from "cloudflare:workers";

export type StoredResult = {
  id: string;
  my_type: string;
  ideal_type: string;
  answers: string;
  axes: string;
  created_at: number;
};

export async function ensureResultsSchema() {
  const db = env.DB;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS test_results (
      id TEXT PRIMARY KEY,
      my_type TEXT NOT NULL,
      ideal_type TEXT NOT NULL,
      answers TEXT NOT NULL,
      axes TEXT NOT NULL,
      created_at INTEGER NOT NULL
    )`),
    db.prepare("CREATE INDEX IF NOT EXISTS test_results_created_at_idx ON test_results(created_at DESC)"),
    db.prepare("CREATE INDEX IF NOT EXISTS test_results_pair_idx ON test_results(my_type, ideal_type)"),
  ]);
}

export function getD1(){ return env.DB; }

export async function getStoredResult(id:string){
  await ensureResultsSchema();
  return env.DB.prepare("SELECT * FROM test_results WHERE id = ? LIMIT 1").bind(id).first<StoredResult>();
}
