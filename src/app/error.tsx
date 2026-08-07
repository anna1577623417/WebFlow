"use client";

import Link from "next/link";

type ErrorBoundaryProps = Readonly<{
  error: Error;
  reset: () => void;
}>;

export default function ErrorBoundary({ error: _error, reset }: ErrorBoundaryProps) {
  void _error;

  return (
    <section className="status-page" aria-labelledby="error-title">
      <p className="eyebrow">暂时无法完成请求</p>
      <h1 id="error-title">页面出现了问题</h1>
      <p>请重试；如果问题持续存在，请稍后再访问。</p>
      <div className="status-page__actions">
        <button onClick={reset} type="button">
          重试
        </button>
        <Link href="/">回到首页</Link>
      </div>
    </section>
  );
}
