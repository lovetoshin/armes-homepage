'use client'

import { useEffect, useState } from 'react'

// 프로그램에서 「로그인하고 무료로 시작」을 누르면 여기로 온다(형님 목업 컨펌 2026-12-27).
//   주소 = /donsnake?free=shorts&cb=http://127.0.0.1:<포트>/api/license/callback&state=<확인표>
//  · 로그인 전 → 「먼저 로그인해 주십시오」 한 줄(로그인하면 이 주소로 다시 온다)
//  · 로그인 후 → 「이 컴퓨터에 등록」 화면. 손님이 직접 눌러야만 키를 받아 프로그램으로 돌려보낸다.
//  · ★키는 이 컴퓨터(127.0.0.1)의 정해진 주소로만 보낸다 — 남이 만든 주소로 키가 새지 않게.
const SELLERAI = 'https://www.armes.co.kr/sellerai'
const APPS: Record<string, { service: string; name: string }> = {
  shorts: { service: 'shortsbooster', name: '쇼츠릴스부스터' },
}

type Target = { service: string; name: string; cb: string; state: string }

function readTarget(search: string): Target | 'bad' | null {
  const q = new URLSearchParams(search)
  const free = q.get('free')
  if (!free) return null
  const app = Object.hasOwn(APPS, free) ? APPS[free] : null
  const state = q.get('state') ?? ''
  try {
    const u = new URL(q.get('cb') ?? '')
    const safe = u.protocol === 'http:' && u.hostname === '127.0.0.1' && u.port !== ''
      && u.pathname === '/api/license/callback' && !u.username && !u.password && !u.search && !u.hash
    if (!app || !safe || !/^[A-Za-z0-9_-]{16,128}$/.test(state)) return 'bad'
    return { ...app, cb: u.origin + u.pathname, state }
  } catch {
    return 'bad'
  }
}

export default function AppRegister() {
  const [target, setTarget] = useState<Target | 'bad' | null>(null)
  const [email, setEmail] = useState<string | null | undefined>(undefined) // undefined=확인 중, null=로그인 전
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const t = readTarget(window.location.search)
    if (!t) return
    setTarget(t)
    fetch(`${SELLERAI}/api/auth/status`, { credentials: 'include' })
      .then((r) => r.json())
      .then((d) => setEmail(d.loggedIn ? (d.email ?? '') : null))
      .catch(() => setEmail(null))
  }, [])

  function close() {
    window.history.replaceState(null, '', '/donsnake')
    setTarget(null)
  }

  async function register(t: Target) {
    setBusy(true); setError(null)
    try {
      const r = await fetch(`${SELLERAI}/api/booster/${t.service}/free`, { method: 'POST', credentials: 'include' })
      if (r.status === 401) { setEmail(null); setBusy(false); return }
      const j = await r.json()
      if (!j.success || !j.data?.key) throw new Error(j.message)
      window.location.assign(`${t.cb}?${new URLSearchParams({ key: j.data.key, state: t.state })}`)
    } catch (e) {
      setError((e instanceof Error && e.message && !/fetch|JSON/i.test(e.message)) ? e.message : '등록하지 못했습니다. 잠시 뒤 다시 시도해 주십시오.')
      setBusy(false)
    }
  }

  if (!target || email === undefined) return null
  if (target !== 'bad' && email === null) {
    return (
      <>
        <p className="ds-reg-first">{target.name}를 등록하시려면 먼저 로그인해 주십시오.</p>
        <style>{`.ds-reg-first{display:inline-block;margin:28px 0 -20px;padding:10px 20px;border-radius:980px;background:#1d1d1f;color:#fff;font-size:14px;font-weight:600;line-height:1.5;text-wrap:balance}`}</style>
      </>
    )
  }

  return (
    <div className="ds-reg">
      <div className="box" role="dialog" aria-modal="true" aria-labelledby="ds-reg-title">
        {target === 'bad' ? (
          <>
            <h2 id="ds-reg-title">이 주소는 쓸 수 없습니다</h2>
            <p>프로그램에서 로그인을 다시 눌러 주십시오.</p>
          </>
        ) : (
          <>
            <h2 id="ds-reg-title">{target.name}를<br />이 컴퓨터에 등록합니다</h2>
            <p><b>{email}</b> 계정의<br />무료 키가 프로그램에 자동으로 들어갑니다.</p>
            <button className="go" onClick={() => register(target)} disabled={busy}>{busy ? '등록 중…' : '이 컴퓨터에 등록'}</button>
            {error && <p className="bad" role="alert">{error}</p>}
          </>
        )}
        <button className="no" onClick={close} disabled={busy}>{target === 'bad' ? '닫기' : '취소'}</button>
      </div>
      <style>{`
        .ds-reg{position:fixed;inset:0;z-index:2000;background:#f5f5f7;display:flex;align-items:center;justify-content:center;padding:24px;overflow:auto;text-align:center}
        .ds-reg .box{background:#fff;border-radius:24px;max-width:460px;width:100%;padding:34px 30px;box-sizing:border-box;box-shadow:0 2px 8px rgba(0,0,0,.04),0 8px 24px rgba(0,0,0,.08)}
        .ds-reg h2{font-size:23px;font-weight:800;line-height:1.45;margin:0 0 10px;color:#1d1d1f;text-wrap:balance}
        .ds-reg p{font-size:15px;line-height:1.6;color:#6e6e73;margin:0 0 22px;text-wrap:balance;overflow-wrap:anywhere}
        .ds-reg p b{color:#1d1d1f}
        .ds-reg .bad{color:#c0332b;margin:14px 0 0}
        .ds-reg button{display:block;width:100%;border-radius:14px;font:inherit;cursor:pointer;white-space:nowrap}
        .ds-reg button:disabled{opacity:.6;cursor:default}
        .ds-reg .go{border:0;background:#0066cc;color:#fff;font-size:17px;font-weight:700;padding:16px}
        .ds-reg .go:hover{background:#0077ed}
        .ds-reg .no{border:1px solid #d2d2d7;background:#fff;color:#1d1d1f;font-size:16px;font-weight:700;padding:13px;margin-top:12px}
      `}</style>
    </div>
  )
}
