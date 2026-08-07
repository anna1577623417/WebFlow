import Link from "next/link";

export default function NotFound() {
  return (
    <section className="status-page" aria-labelledby="not-found-title">
      <p className="eyebrow">404</p>
      <h1 id="not-found-title">未找到这个页面</h1>
      <p>链接可能已变更，或这个页面尚未建立。</p>
      <Link href="/">回到首页</Link>
    </section>
  );
}
