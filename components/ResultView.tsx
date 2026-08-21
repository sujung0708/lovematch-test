import { AXES, axisShare, pairInsights, PROFILES, TYPE_CAPTIONS, type AxisTotals } from "../lib/mbti";
import ResultActions from "./ResultActions";
import Link from "next/link";

export default function ResultView({myType,idealType,axes,createdAt}:{myType:string;idealType:string;axes:AxisTotals;createdAt?:number}){
  const profile=PROFILES[idealType];
  const insights=pairInsights(myType,idealType);
  return <main className="result-page">
    <header className="site-header compact"><Link className="logo" href="/"><span className="logo-mark">16</span><span>TYPE MATCH</span></Link><span className="header-meta">SHARED RESULT</span></header>
    <div className="result-wrap">
      <section className="result-masthead">
        <p className="result-overline">PERSONAL MATCH · {TYPE_CAPTIONS[myType]}</p>
        <div className="pair-code"><span>{myType}</span><i>×</i><span>{idealType}</span></div>
        <h1>당신의 맞춤 이상형은<br/>‘{profile.name}’</h1>
        <p>{TYPE_CAPTIONS[myType]}인 성향과 7가지 실제 연애 선택을 함께 분석한 결과예요. 답변에서 드러난 소통·위로·생활 리듬을 중심으로 추천했습니다.</p>
      </section>
      <div className="result-grid">
        <article className="result-card profile-card">
          <p className="card-label">01 · RECOMMENDED PROFILE</p>
          <div className="profile-head"><div className="profile-monogram">{idealType}</div><div><h2>{profile.name}</h2><p>{idealType} · {profile.role}</p></div></div>
          <p className="profile-summary">{profile.summary}</p>
          <div className="tag-row">{profile.tags.map(tag=><span className="tag" key={tag}># {tag}</span>)}</div>
        </article>
        <article className="result-card">
          <p className="card-label">02 · IDEAL AXES</p>
          <div className="axis-list">{AXES.map(axis=>{const share=Math.round(axisShare(axes,axis.a,axis.b)*100);return <div className="axis-row" key={axis.label}><div><b>{axis.label} · {axis.a} {share}%</b><span>{axis.b} {100-share}%</span></div><div className="axis-track"><i style={{width:`${share}%`}}/></div></div>;})}</div>
        </article>
        <article className="result-card full-card"><p className="card-label">03 · WHY YOU MATCH</p><div className="insight-grid">{insights.map(item=><div className="insight-item" key={item.axis}><b>{item.axis}</b><p>{item.text}</p></div>)}</div></article>
        <article className="result-card full-card"><p className="card-label">04 · RELATIONSHIP GUIDE</p><div className="guide-grid">
          <div className="guide-item"><span>✓</span><h3>이런 모습에 끌려요</h3><ul>{profile.strengths.map(text=><li key={text}>{text}</li>)}</ul></div>
          <div className="guide-item"><span>!</span><h3>갈등 시 주의점</h3><p>{profile.watch}</p></div>
          <div className="guide-item"><span>↗</span><h3>추천 데이트</h3><p>{profile.date}</p></div>
        </div></article>
      </div>
      <ResultActions myType={myType} idealType={idealType} name={profile.name}/>
      {createdAt&&<p className="result-date">테스트 완료 · {new Intl.DateTimeFormat("ko-KR",{dateStyle:"medium",timeZone:"Asia/Seoul"}).format(createdAt)}</p>}
      <p className="result-note">MBTI는 사람을 단정하는 진단 도구가 아니며, 실제 궁합은 가치관·소통 방식·생활 환경에 따라 달라집니다.</p>
    </div>
  </main>;
}
