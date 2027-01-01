// 와이어링 퍼즐 개인정보 처리방침 — 글은 ../legalData.ts 를 그대로 그린다. 여기서 글을 고치지 않는다.
// 주소: https://www.armes.co.kr/wirepuzzle/privacy

import type { Metadata } from "next";
import LegalLayout from "@/components/legal/LegalLayout";
import PolicyView from "../../movieedit/PolicyView";
import { PRIVACY_INTRO, PRIVACY_SECTIONS, LEGAL_DATE_LABEL } from "../legalData";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "와이어링 퍼즐 개인정보 처리방침 | 주식회사 아르메스",
  description: "와이어링 퍼즐 개인정보 처리방침 - 주식회사 아르메스",
  alternates: { canonical: "/wirepuzzle/privacy" },
};

export default function WirepuzzlePrivacyPage() {
  return (
    <LegalLayout title="와이어링 퍼즐 개인정보 처리방침" subtitle={LEGAL_DATE_LABEL} updatedAt="2027년 1월 1일">
      <PolicyView intro={PRIVACY_INTRO} sections={PRIVACY_SECTIONS} />
    </LegalLayout>
  );
}
