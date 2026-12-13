import Link from "next/link";

/** 还没有内容的栏目显示这个占位，而不是假内容。 */
export default function ComingSoon({ title, text, href }: { title: string; text: string; href?: string }) {
  const body = (
    <>
      <small>即将上线</small>
      <strong>{title}</strong>
      <span>{text}</span>
    </>
  );
  return href ? (
    <Link href={href} className="soon">
      {body}
    </Link>
  ) : (
    <div className="soon">{body}</div>
  );
}
