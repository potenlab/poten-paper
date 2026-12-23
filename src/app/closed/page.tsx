import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: '포텐페이퍼 서비스 종료 안내' },
  description: '포텐페이퍼 서비스를 종료했습니다. 저장한 문서는 마이페이지에서 볼 수 있습니다.',
};

const NOTES = [
  { title: '저장한 문서', body: '마이페이지에서 그대로 볼 수 있어요.' },
  { title: '크레딧', body: '사라지지 않아요. 새 서비스에서 이어서 쓸 수 있게 준비하고 있어요.' },
  { title: '계정', body: '새 서비스에서도 지금 계정으로 로그인할 수 있게 준비하고 있어요.' },
];

export default function ClosedPage() {
  return (
    <section className="mx-auto flex w-full max-w-[640px] flex-1 flex-col justify-center break-keep px-4 py-16 sm:px-8 sm:py-24">
      <h1 className="text-[30px] font-bold leading-[1.25] tracking-[-0.02em] text-foreground sm:text-[40px]">
        포텐페이퍼 서비스를
        <br />
        종료했어요
      </h1>
      <p className="mt-5 text-[15px] leading-7 text-foreground/70">
        그동안 이용해 주셔서 고맙습니다. 사업계획서, 견적, 기획서를 한곳에서 만드는 새 AI 서비스를
        준비하고 있어요.
      </p>

      <dl className="mt-9 divide-y divide-border border-y border-border">
        {NOTES.map((note) => (
          <div key={note.title} className="grid gap-1 py-4 sm:grid-cols-[120px_1fr] sm:gap-4">
            <dt className="text-[14px] font-semibold text-foreground">{note.title}</dt>
            <dd className="text-[14px] leading-6 text-foreground/70">{note.body}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/poten-paper/my"
          className="inline-flex h-12 items-center justify-center rounded-xl bg-[#0369A1] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#075985]"
        >
          내 문서 보기
        </Link>
        <a
          href="https://potenlab.dev/contact"
          className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-6 text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground/5"
        >
          문의하기
        </a>
      </div>
    </section>
  );
}
