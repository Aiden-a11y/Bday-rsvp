"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyo1rhzAbUIxgS8cZtnstnGgoyc3H3EIzjYBUGaCy_IVWxW_cnUwBs7uh6kSPFpp8Y/exec";
  const options = [
    { value: "간다", label: "간다 🍻", desc: "좋아. 공식 술자리 멤버 확정." },
    { value: "안가", label: "안가 🙄", desc: "너무 단호한데… 일단 확인함." },
    { value: "아니 못가", label: "아니 못가 😭", desc: "사유가 있어 보이니 인정." },
    { value: "고민중", label: "고민중 🤔", desc: "마음은 이미 반쯤 온 상태." },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!name || !status) {
    alert("이름이랑 참석 여부는 골라줘");
    return;
  }

  try {
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        name,
        status,
        message,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setDone(true);
      setName("");
      setStatus("");
      setMessage("");
    } else {
      alert("제출 실패");
    }
  } catch (error) {
    console.error(error);
    alert("제출 중 오류가 났어");
  }
};

  if (done) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100 flex items-center justify-center p-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl animate-pulse" />
          <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-fuchsia-400/15 blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl animate-pulse" />
        </div>

        <div className="absolute inset-0 bg-black/45" />

        <div className="relative w-full max-w-lg rounded-3xl border border-amber-200/10 bg-zinc-900/90 p-8 shadow-2xl backdrop-blur">
          <h1 className="mb-3 text-3xl font-bold text-amber-300">접수 완료 🍻</h1>
          <p className="mb-6 text-zinc-300">
            응답 잘 받았어. 이제 진짜 올지 안 올지만 남음.
          </p>
          <button
            onClick={() => setDone(false)}
            className="w-full rounded-2xl bg-amber-300 py-3 font-medium text-zinc-950 transition hover:bg-amber-200"
          >
            다시 입력
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#18181b,_#020617_80%,_#000000)] p-6 text-zinc-100">
      <div className="absolute inset-0 overflow-hidden">
  <div className="absolute -left-24 top-[-40px] h-[420px] w-[420px] rounded-full bg-amber-300/35 blur-[100px] animate-pulse" />
  <div className="absolute right-[-80px] top-[10%] h-[420px] w-[420px] rounded-full bg-fuchsia-500/30 blur-[100px] animate-pulse" />
  <div className="absolute left-[30%] bottom-[-100px] h-[460px] w-[460px] rounded-full bg-sky-400/25 blur-[100px] animate-pulse" />
  <div className="absolute right-[22%] bottom-[12%] h-[220px] w-[220px] rounded-full bg-rose-300/20 blur-[100px] animate-pulse" />
</div>

<div className="absolute inset-0 bg-black/10" />

      <div className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[2rem] border border-white/10 bg-zinc-900/70 p-8 shadow-2xl backdrop-blur md:p-10">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-amber-300/70">
            Probably Not a Birthday Party
          </p>

          <h1 className="mb-5 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Aiden’s Birthday Party
            <span className="mt-2 block text-2xl font-medium text-zinc-400 md:text-3xl">
              를 가장한 그냥 술자리
            </span>
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
            생일 핑계를 빌린 그냥 신년(?) 술자리 모임입니다. 참석 여부는{" "}
            <span className="font-medium text-amber-300">3월 18일</span>까지 알려주세요.
          </p>

          <div className="mb-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-zinc-800/80 p-5">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Date
              </p>
              <p className="text-lg font-medium text-zinc-100">March 27, 2026</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-800/80 p-5">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Time
              </p>
              <p className="text-lg font-medium text-zinc-100">7:30 PM</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-zinc-800/80 p-5 sm:col-span-2">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
                Location
              </p>
              <p className="text-lg font-medium text-zinc-100">
                Anaheim or Brea BBQ Chicken
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                Depends on how many people are coming.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-amber-300/20 bg-zinc-800/60 p-5">
            <p className="text-sm text-zinc-300">
              참고: 이건 형식상 RSVP 페이지고, 실질적으로는{" "}
              <span className="font-medium text-amber-300">
                “올 사람 체크하는 술자리 출석부”
              </span>
              입니다.
              <br />
              참고: 근데 인당 15~불은 나오지 않을까. 나는 200불만 낼거야 전체에서^^.
            </p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-zinc-900/90 p-6 text-zinc-100 shadow-2xl backdrop-blur md:p-8">
          <div className="mb-6">
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-amber-300/70">
              RSVP
            </p>
            <h2 className="text-2xl font-semibold md:text-3xl">참석 여부 알려줘</h2>
            <p className="mt-2 text-sm text-zinc-400">
              버튼 하나 고르고, 이름 쓰고, 한마디 남기면 끝.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">이름</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="예: Aiden / Jamie / 술친구1"
                className="w-full rounded-2xl border border-white/10 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-amber-300/50"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                어떻게 할래??
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {options.map((option) => {
                  const active = status === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setStatus(option.value)}
                      className={`rounded-2xl border px-4 py-4 text-left transition ${
                        active
                          ? "border-amber-300 bg-amber-300 text-zinc-950"
                          : "border-white/10 bg-zinc-800 text-zinc-100 hover:border-amber-300/30 hover:bg-zinc-700/80"
                      }`}
                    >
                      <div className="font-medium">{option.label}</div>
                      <div
                        className={`mt-1 text-sm ${
                          active ? "text-zinc-800" : "text-zinc-400"
                        }`}
                      >
                        {option.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-200">
                한마디 남기기
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="예: 생일은 핑계고 치킨이 목적"
                rows={4}
                className="w-full resize-none rounded-2xl border border-white/10 bg-zinc-800 px-4 py-3 text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-amber-300/50"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-amber-300 py-3.5 font-medium text-zinc-950 transition hover:bg-amber-200"
            >
              제출
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}