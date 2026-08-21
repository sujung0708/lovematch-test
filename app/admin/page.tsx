"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { QUESTIONS } from "../../lib/mbti";

type Count={type:string;count:number};
type Stats={total:number;myTypes:Count[];idealTypes:Count[];pairs:{my_type:string;ideal_type:string;count:number}[];daily:{day:string;count:number}[];recent:{id:string;my_type:string;ideal_type:string;created_at:number}[];questions:{choice:number;count:number}[][]};

export default function AdminPage(){
  const [stats,setStats]=useState<Stats|null>(null);const [needsLogin,setNeedsLogin]=useState(false);const [password,setPassword]=useState("");const [error,setError]=useState("");const [loading,setLoading]=useState(true);
  async function load(){setLoading(true);const response=await fetch("/api/admin/stats",{cache:"no-store"});if(response.status===401){setNeedsLogin(true);setLoading(false);return;}if(!response.ok){setError("통계를 불러오지 못했어요.");setLoading(false);return;}setStats(await response.json());setNeedsLogin(false);setLoading(false);}
  useEffect(()=>{
    let active=true;
    fetch("/api/admin/stats",{cache:"no-store"}).then(async response=>{
      if(!active)return;
      if(response.status===401){setNeedsLogin(true);setLoading(false);return;}
      if(!response.ok){setError("통계를 불러오지 못했어요.");setLoading(false);return;}
      setStats(await response.json());setNeedsLogin(false);setLoading(false);
    });
    return()=>{active=false};
  },[]);
  async function login(event:FormEvent){event.preventDefault();setError("");const response=await fetch("/api/admin/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({password})});if(!response.ok){setError("비밀번호가 맞지 않아요.");return;}setPassword("");await load();}
  async function logout(){await fetch("/api/admin/logout",{method:"POST"});setStats(null);setNeedsLogin(true);}
  const topPair=stats?.pairs[0];
  const maxDaily=useMemo(()=>Math.max(1,...(stats?.daily.map(item=>item.count)??[])),[stats]);

  if(loading)return <main className="admin-center"><div className="admin-login"><span className="kicker">ADMIN ANALYTICS</span><h1>통계를 불러오는 중</h1><div className="small-loader"/></div></main>;
  if(needsLogin)return <main className="admin-center"><form className="admin-login" onSubmit={login}><Link href="/" className="logo"><span className="logo-mark">16</span><span>TYPE MATCH</span></Link><span className="kicker">OWNER ONLY</span><h1>관리자 통계</h1><p>참여자의 익명 결과와 질문별 선택률을 확인할 수 있어요.</p><label>관리자 비밀번호<input type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" required/></label>{error&&<p className="form-error">{error}</p>}<button className="primary-button">통계 확인하기</button></form></main>;
  if(!stats)return null;
  return <main className="admin-shell">
    <header className="admin-header"><div><span className="kicker">LIVE ADMIN ANALYTICS</span><h1>TYPE MATCH 16 통계</h1><p>개인정보 없이 MBTI, 추천 결과와 7개 답변만 집계합니다.</p></div><div><button className="outline-button" onClick={()=>void load()}>새로고침</button><button className="outline-button" onClick={logout}>로그아웃</button></div></header>
    <section className="metric-grid"><article><span>TOTAL RESULTS</span><strong>{stats.total.toLocaleString()}</strong><small>누적 완료 수</small></article><article><span>TOP MY TYPE</span><strong>{stats.myTypes[0]?.type??"—"}</strong><small>{stats.myTypes[0]?.count??0}명</small></article><article><span>TOP IDEAL TYPE</span><strong>{stats.idealTypes[0]?.type??"—"}</strong><small>{stats.idealTypes[0]?.count??0}회 추천</small></article><article><span>TOP PAIR</span><strong>{topPair?`${topPair.my_type}×${topPair.ideal_type}`:"—"}</strong><small>{topPair?.count??0}건</small></article></section>
    <div className="admin-grid">
      <section className="admin-card"><header><span>01</span><h2>나의 MBTI 분포</h2></header><BarList rows={stats.myTypes} total={stats.total}/></section>
      <section className="admin-card"><header><span>02</span><h2>추천 이상형 분포</h2></header><BarList rows={stats.idealTypes} total={stats.total}/></section>
      <section className="admin-card full"><header><span>03</span><h2>최근 14일 참여</h2></header><div className="daily-chart">{stats.daily.length?stats.daily.map(item=><div key={item.day}><i style={{height:`${Math.max(8,item.count/maxDaily*100)}%`}}/><b>{item.count}</b><span>{item.day.slice(5)}</span></div>):<p className="empty">아직 데이터가 없어요.</p>}</div></section>
      <section className="admin-card full"><header><span>04</span><h2>질문별 선택률</h2></header><div className="question-stats">{QUESTIONS.map((question,index)=>{const rows=stats.questions[index]??[];const total=rows.reduce((sum,row)=>sum+Number(row.count),0);return <article key={question.title}><h3>Q{index+1}. {question.title}</h3><div>{question.answers.map((answer,choice)=>{const count=Number(rows.find(row=>Number(row.choice)===choice)?.count??0);const percent=total?Math.round(count/total*100):0;return <p key={answer.text}><span><b>{String.fromCharCode(65+choice)}</b>{answer.text}</span><i><em style={{width:`${percent}%`}}/></i><strong>{percent}%</strong></p>})}</div></article>})}</div></section>
      <section className="admin-card full"><header><span>05</span><h2>최근 완료 결과</h2></header><div className="recent-table"><div className="table-head"><span>완료 시각</span><span>나의 유형</span><span>추천 유형</span><span>결과</span></div>{stats.recent.map(row=><div key={row.id}><span>{new Intl.DateTimeFormat("ko-KR",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Seoul"}).format(row.created_at)}</span><b>{row.my_type}</b><b>{row.ideal_type}</b><Link href={`/result/${row.id}`} target="_blank">열기 ↗</Link></div>)}</div></section>
    </div>
  </main>;
}

function BarList({rows,total}:{rows:Count[];total:number}){return <div className="bar-list">{rows.length?rows.map(row=>{const percent=total?Math.round(row.count/total*100):0;return <div key={row.type}><p><b>{row.type}</b><span>{row.count} · {percent}%</span></p><i><em style={{width:`${percent}%`}}/></i></div>}):<p className="empty">아직 데이터가 없어요.</p>}</div>}
