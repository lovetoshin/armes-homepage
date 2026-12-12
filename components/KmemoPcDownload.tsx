"use client";
// K메모 PC 버전 다운로드 배너 + PC 설치 방법 3단계 (2026-12-11 · K메모 세션 시안 그대로)
//   시안 원본 = F:\APP\kmemo\목업\20261211_홈페이지_PC다운로드배너\index.html
//   · 자리: 상세 페이지 스토어 버튼 바로 아래(배너) / 화면 사진 아래(설치 방법)
//   · 버튼은 고정 주소 /kmemo/download 를 쓴다 → next.config.ts 에서 R2 설치파일로 302.
//     새 판이 나오면 next.config.ts 의 그 한 줄만 바꾼다(설치파일은 홈페이지에 넣지 않음).
//   · 폰으로 들어오면 설치파일을 받아도 못 쓰니 「PC로 보낼 주소 복사」로 바뀐다(시안대로).
import { useEffect, useState } from "react";

const PAGE_URL = "https://www.armes.co.kr/projects/kmemo";
const DOWNLOAD_PATH = "/kmemo/download";
const FILE_NAME = "KMemo-Setup-1.0.2.exe";

function useIsPhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const ua = navigator.userAgent || "";
    setPhone(/Android|iPhone|iPad|iPod|Mobile/i.test(ua));
  }, []);
  return phone;
}

function MonitorArt({ phone }: { phone: boolean }) {
  return (
    <div className={`relative flex-none ${phone ? "w-full h-[150px]" : "w-[210px] h-[132px]"}`} aria-hidden="true">
      <div className="absolute inset-x-0 top-0 bottom-[14px] rounded-[10px] bg-gradient-to-br from-[#3B5B8C] to-[#6E8FBF] border-4 border-[#2E3036] overflow-hidden">
        <div className="absolute w-[46px] h-[40px] rounded shadow-[0_3px_8px_rgba(0,0,0,.3)] bg-[#FFE86B]" style={phone ? { left: 20, top: 18 } : { left: 14, top: 14 }} />
        <div className="absolute w-[46px] h-[40px] rounded shadow-[0_3px_8px_rgba(0,0,0,.3)] bg-[#BDE8A0]" style={phone ? { left: 90, top: 44 } : { left: 70, top: 36 }} />
        <div className="absolute right-0 top-0 bottom-0 w-[56px] bg-[#25262B] px-1 py-[5px] flex flex-col gap-1">
          <span className="h-[22px] rounded-[3px] bg-[#FFE86B]" />
          <span className="h-[22px] rounded-[3px] bg-[#B4DAFF]" />
          <span className="h-[22px] rounded-[3px] bg-[#FFBCD3]" />
        </div>
      </div>
      <div className="absolute left-1/2 bottom-0 w-[70px] h-[14px] -ml-[35px] bg-[#2E3036] rounded-b-md" />
    </div>
  );
}

export function KmemoPcBanner() {
  const phone = useIsPhone();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PAGE_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("이 주소를 복사해 PC로 보내 주세요", PAGE_URL);
    }
  };

  return (
    <div
      className={`relative overflow-hidden mt-6 rounded-[22px] bg-[#1C1D21] text-white flex ${
        phone ? "flex-col items-stretch gap-[18px] px-5 py-[22px]" : "items-center gap-7 px-8 py-7"
      } after:content-[''] after:absolute after:-right-[60px] after:-top-[80px] after:w-[260px] after:h-[260px] after:rounded-full after:bg-[radial-gradient(circle,rgba(255,216,77,.18),transparent_70%)] after:pointer-events-none`}
    >
      <MonitorArt phone={phone} />
      <div className="flex-1 min-w-0 relative z-[1] keep-all [overflow-wrap:break-word]">
        <p className="text-[12.5px] font-bold text-[#FFD84D] mb-1.5">윈도우 PC 버전</p>
        <h2 className={`font-extrabold tracking-[-0.3px] mb-2 [text-wrap:balance] ${phone ? "text-[21px]" : "text-[26px]"}`}>
          {phone ? "PC 바탕화면에서도 K메모" : "바탕화면에 메모를 붙여 두세요"}
        </h2>
        {phone ? (
          <p className="text-[14.5px] leading-[1.6] text-white/75 [text-wrap:balance]">
            설치파일은 PC에서 받아야 합니다. PC에서{" "}
            <span className="whitespace-nowrap">armes.co.kr/projects/kmemo</span> 를 열어 주세요.
          </p>
        ) : (
          <p className="text-[14.5px] leading-[1.6] text-white/75 [text-wrap:balance]">
            바탕화면 어디에나 메모를 놓고 오른쪽 보관함에 모아 둡니다. 폰과 같은 계정으로 로그인하면 자동으로 동기화됩니다.
          </p>
        )}
        <div className="flex items-center gap-3.5 mt-[18px] flex-wrap">
          {phone ? (
            <button
              type="button"
              onClick={copy}
              className="w-full h-[50px] rounded-2xl bg-[#3A3C43] text-white text-[15.5px] font-extrabold inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
            >
              {copied ? "✓ 주소를 복사했습니다" : "🔗 PC로 보낼 주소 복사"}
            </button>
          ) : (
            <>
              <a
                href={DOWNLOAD_PATH}
                className="h-[54px] px-[26px] rounded-2xl bg-[#FFD84D] text-[#1C1D21] text-[16.5px] font-extrabold inline-flex items-center gap-2.5 whitespace-nowrap hover:bg-[#FFCF26] transition-colors"
              >
                ⬇ PC 버전 무료 다운로드
              </a>
              <span className="text-[13px] text-white/60 whitespace-nowrap">Windows 10·11 · 설치파일 1.5MB · v1.0.2</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function KmemoPcSteps() {
  const phone = useIsPhone();
  if (phone) return null; // 시안: 폰 화면에는 설치 방법 없음
  return (
    <section className="mb-16">
      <h2 className="text-2xl font-extrabold text-[#191F28] mb-6 keep-all">PC 설치 방법</h2>
      <ol className="grid sm:grid-cols-3 gap-3 list-none p-0 m-0">
        <li className="border border-[#E5E8EB] rounded-2xl px-4 pt-4 pb-[18px] text-[14px] text-[#4E5968] leading-[1.6] keep-all [text-wrap:balance]">
          <em className="not-italic inline-flex w-[22px] h-[22px] rounded-full bg-[#E8F3FF] text-[#1B64DA] text-[12px] font-extrabold items-center justify-center mb-2">1</em>
          <b className="block text-[#191F28] text-[15px] mb-1">설치파일 받기</b>
          위 노란 버튼을 누르면 <span className="whitespace-nowrap">「{FILE_NAME}」</span>를 받습니다.
        </li>
        <li className="border border-[#E5E8EB] rounded-2xl px-4 pt-4 pb-[18px] text-[14px] text-[#4E5968] leading-[1.6] keep-all [text-wrap:balance]">
          <em className="not-italic inline-flex w-[22px] h-[22px] rounded-full bg-[#E8F3FF] text-[#1B64DA] text-[12px] font-extrabold items-center justify-center mb-2">2</em>
          <b className="block text-[#191F28] text-[15px] mb-1">실행해서 설치</b>
          받은 파일을 두 번 누르면 설치가 끝나고 K메모가 켜집니다. 브라우저가 「흔하지 않은 파일」이라고 하면 「유지」를 누릅니다. 「Windows의 PC 보호」 창이 뜨면 「추가 정보」 → 「실행」을 누릅니다.
        </li>
        <li className="border border-[#E5E8EB] rounded-2xl px-4 pt-4 pb-[18px] text-[14px] text-[#4E5968] leading-[1.6] keep-all [text-wrap:balance]">
          <em className="not-italic inline-flex w-[22px] h-[22px] rounded-full bg-[#E8F3FF] text-[#1B64DA] text-[12px] font-extrabold items-center justify-center mb-2">3</em>
          <b className="block text-[#191F28] text-[15px] mb-1">폰과 동기화</b>
          보관함 톱니 버튼 → 「폰과 동기화」에서 폰과 같은 구글·카카오 계정으로 로그인합니다.
        </li>
      </ol>
    </section>
  );
}
