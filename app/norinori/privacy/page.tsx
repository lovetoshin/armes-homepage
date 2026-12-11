// 노리노리 개인정보 처리방침 — 원본 F:\APP\norinori\문서\20261211_홈페이지소개\노리노리_홈페이지_소개자료.md 의 「5-2) 개인정보 처리방침」과 같은 글.
// 글은 ../legalData.ts(= 원본 변환본, _tmp/gen_norinori_legal.mjs)를 그대로 그린다. 여기서 글을 고치지 않는다.
// 주소: https://www.armes.co.kr/norinori/privacy

import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import HtmlPolicyView from "../../hwangso-stock/HtmlPolicyView";
import { PRIVACY_HTML, PRIVACY_DATE_LABEL } from "../legalData";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "노리노리 개인정보 처리방침 | 주식회사 아르메스",
  description: "노리노리 개인정보 처리방침 - 주식회사 아르메스",
  alternates: { canonical: "/norinori/privacy" },
};

export default function NorinoriPrivacyPage() {
  return (
    <LegalLayout title="노리노리 개인정보 처리방침" subtitle={PRIVACY_DATE_LABEL} updatedAt="2026년 12월 11일">
      <HtmlPolicyView html={PRIVACY_HTML} />
    </LegalLayout>
  );
}
