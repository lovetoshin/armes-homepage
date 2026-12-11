// K메모 개인정보 처리방침 — 원본 F:\APP\kmemo\문서\20261211_약관처리방침\K메모_이용약관_개인정보처리방침.md 의 「개인정보 처리방침」과 같은 글.
// 글은 ../legalData.ts(= 앱 원본 변환본)를 그대로 그린다. 여기서 글을 고치지 않는다.
// 주소: https://www.armes.co.kr/kmemo/privacy

import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import PolicyView from "../../movieedit/PolicyView";
import { PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_FOOTER, LEGAL_DATE_LABEL } from "../legalData";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "K메모 개인정보 처리방침 | 주식회사 아르메스",
  description: "K메모 개인정보 처리방침 - 주식회사 아르메스",
  alternates: { canonical: "/kmemo/privacy" },
};

export default function KmemoPrivacyPage() {
  return (
    <LegalLayout title="K메모 개인정보 처리방침" subtitle={LEGAL_DATE_LABEL} updatedAt="2026년 12월 11일">
      <PolicyView intro={PRIVACY_INTRO} sections={PRIVACY_SECTIONS} />
      <div className="text-[#4E5968] text-[15px] leading-[1.9] space-y-1">
        {PRIVACY_FOOTER.map((t) => (
          <p key={t}>{t}</p>
        ))}
      </div>
    </LegalLayout>
  );
}
