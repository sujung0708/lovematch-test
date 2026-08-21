import Link from "next/link";
export default function ResultNotFound(){return <main className="center-page"><div className="empty-card"><span className="kicker">RESULT NOT FOUND</span><h1>결과를 찾을 수 없어요.</h1><p>링크가 잘렸거나 존재하지 않는 결과예요. 새로운 테스트를 시작해보세요.</p><Link href="/" className="primary-button link-button">테스트 시작하기</Link></div></main>}
