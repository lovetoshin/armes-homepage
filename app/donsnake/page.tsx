import type { Metadata } from "next";
import AppRegister from "./AppRegister";
import DonsnakeAuth from "./DonsnakeAuth";
import DonsnakeShelf, { type Card } from "./DonsnakeShelf";

// 돈스네이크 허브 — 애플 스타일(라이트). 2x2 넓은 가로 카드(이모지 왼쪽·글 오른쪽·가격/버튼 한 줄).
export const metadata: Metadata = {
  title: "돈스네이크 — 사람이 하던 판매 일을, 프로그램이 대신합니다",
  description:
    "셀러AI·블로그부스터·인별부스터·쇼츠릴스부스터. 상품 사진, 블로그 글, 인스타 게시물, 짧은 영상까지 판매에 필요한 일을 프로그램이 대신합니다.",
  alternates: { canonical: "/donsnake" },
};

const SELLERAI = "https://www.armes.co.kr/sellerai/studio/pricing";
const BOOSTER = (s: string) => `https://www.armes.co.kr/sellerai/booster/${s}`;

// 셀러AI만 유료, 부스터 3종은 무료 · 쿠팡풀자동화·그로스박스 카드는 뺌(형님 지시 2026-12-27, 목업 컨펌)
const CARDS: Card[] = [
  { tag: "유료", name: "셀러AI", lead: "쿠팡풀자동화·상세페이지 자동화", emoji: "🛍️",
    copy: ["1688 상품 수집부터 상세페이지 제작,", "쿠팡 등록, 1688 발주까지 셀러AI 하나로 이어집니다."],
    price: <>월 29,000원~<em> · </em><span>쿠팡 등록은 프로맥스 99,000원</span></>, href: SELLERAI, cta: "구매하기" },
  { tag: "이용권", free: true, name: "블로그부스터", lead: "검색 잡는 블로그 글, 자동 발행", emoji: "✍️",
    copy: ["주제만 정하면 글과 사진을 만들어 네이버에 올려 드립니다."],
    price: "기간 제한 없음", href: BOOSTER("blogbooster"), cta: "이용권" },
  { tag: "이용권", free: true, name: "인별부스터", lead: "인스타 게시물, 자동 제작·예약", emoji: "📷",
    copy: ["내 상품과 가게를 매일 노출할 카드 뉴스를 만들어 드립니다."],
    price: "기간 제한 없음", href: BOOSTER("instabooster"), cta: "이용권" },
  { tag: "이용권", free: true, name: "쇼츠릴스부스터", lead: "상품 사진으로 만드는 쇼츠", emoji: "🎬",
    copy: ["대사부터 목소리, 자막까지 넣은 세로 영상을 만들어 드립니다."],
    price: "기간 제한 없음", href: BOOSTER("shortsbooster"), cta: "이용권" },
];

export default function DonsnakePage() {
  return (
    <main className="ds">
      {/* 우상단 로그인 정보는 지웠다 — 가운데(히어로)에 같은 정보·마이페이지가 있다(형님 지시 2026-10-12) */}
      <section className="hero">
        <h1>돈스네이크</h1>
        <p className="tagline">사람이 하던 판매 일을, 프로그램이 대신합니다.</p>
        <p className="lede">상품 사진부터 블로그·인스타·짧은 영상까지. 필요한 것만 골라 쓰세요.</p>
        <AppRegister />
        <DonsnakeAuth variant="hero" />
      </section>

      <DonsnakeShelf cards={CARDS} />

      <style>{`
        body{background:#fff}
        .ds{
          --bg:#fff; --gray:#f5f5f7; --t1:#1d1d1f; --t2:#6e6e73; --t3:#86868b; --blue:#0066cc; --blue2:#0077ed;
          --shadow:0 2px 8px rgba(0,0,0,.04),0 10px 30px rgba(0,0,0,.07);
          --shadow-h:0 8px 20px rgba(0,0,0,.08),0 20px 48px rgba(0,0,0,.14);
          --font:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,system-ui,sans-serif;
          background:var(--bg);color:var(--t1);font-family:var(--font);word-break:keep-all;-webkit-font-smoothing:antialiased;
          width:100%;padding:112px 0 64px;position:relative;
        }
        .ds .hero{text-align:center;max-width:1080px;margin:0 auto 48px;padding:0 24px;width:100%;box-sizing:border-box}
        .ds .hero h1{font-size:46px;font-weight:800;letter-spacing:-.04em;line-height:1;margin:0 0 10px}
        .ds .tagline{font-size:20px;font-weight:700;letter-spacing:-.02em;color:var(--t1);margin:0 0 6px;line-height:1.2}
        .ds .lede{font-size:15px;color:var(--t2);margin:0;line-height:1.4;text-wrap:balance}
        .ds .shelf{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch;max-width:1080px;margin:0 auto;width:100%;padding:0 24px;box-sizing:border-box}
        .ds .card{display:flex;gap:18px;background:var(--bg);border-radius:18px;padding:18px 22px;
          box-shadow:var(--shadow);transition:box-shadow .3s,transform .3s;text-align:left;align-items:flex-start}
        .ds .card:hover{box-shadow:var(--shadow-h);transform:translateY(-4px)}
        .ds .emoji{flex:0 0 auto;font-size:40px;line-height:1;margin-top:2px}
        .ds .body{flex:1;align-self:stretch;display:flex;flex-direction:column;min-width:0}
        .ds .tag{align-self:flex-start;font-size:12px;font-weight:700;color:var(--t2);background:var(--gray);padding:3px 10px;border-radius:980px;margin-bottom:7px}
        .ds .tag.free{background:var(--blue);color:#fff}
        .ds .tag.soon{background:#f0f0f2;color:#86868b}
        .ds .card.soon{cursor:default;opacity:.72}
        .ds .card.soon:hover{transform:none;box-shadow:var(--shadow)}
        .ds .cta.off{background:#e8e8ed;color:#a1a1a6}
        .ds .card.soon:hover .cta.off{background:#e8e8ed;color:#a1a1a6}
        .ds .card h3{font-size:21px;font-weight:800;letter-spacing:-.02em;margin:0 0 4px}
        .ds .lead{font-size:15px;font-weight:700;color:var(--blue);margin:0 0 8px;line-height:1.35}
        .ds .copy{margin:0 0 12px}
        .ds .copy p{font-size:14px;line-height:1.6;color:var(--t1);margin:0;text-wrap:balance}
        .ds .foot{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:auto}
        .ds .price{font-size:13px;font-weight:600;color:#75757a;white-space:nowrap}
        .ds .price em{font-style:normal}
        .ds .cta{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;
          padding:9px 24px;border-radius:980px;font-size:14px;font-weight:700;transition:all .2s;white-space:nowrap;
          background:var(--blue);color:#fff}
        .ds .card:hover .cta{background:var(--blue2)}
        @media (max-width:820px){
          .ds{padding-top:88px}
          .ds .hero h1{font-size:40px}
          .ds .shelf{grid-template-columns:minmax(0,1fr)}
          .ds .card{padding:18px 20px;gap:16px}
          .ds .emoji{font-size:38px}
        }
        @media (max-width:480px){
          .ds .card{padding:18px;gap:14px}
          .ds .emoji{font-size:34px}
          .ds .foot{gap:8px}
          .ds .price{font-size:12px}
          .ds .cta{padding:9px 16px}
          .ds .price span{display:block}
          .ds .price em{display:none}
        }
      `}</style>
    </main>
  );
}
