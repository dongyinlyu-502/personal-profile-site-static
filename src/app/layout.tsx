import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-sc";
import "./globals.css";

const text = {
  title: "\u5415\u4e1c\u94f6 | \u4e2a\u4eba\u7ecf\u5386\u4e0e\u9879\u76ee\u8bb0\u5f55",
  description:
    "\u8bb0\u5f55\u4e2a\u4eba\u7ecf\u5386\u3001\u9879\u76ee\u3001\u6587\u7ae0\u3001\u60f3\u6cd5\u4e0e\u8363\u8a89\u7684\u4e2d\u6587\u4e2a\u4eba\u7f51\u7ad9\u3002",
};

export const metadata: Metadata = {
  title: text.title,
  description: text.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col">
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-200 bg-[#f7f3ec] py-8">
          <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-5 text-sm text-stone-500 sm:flex-row sm:px-8">
            <span>{`\u00a9 ${new Date().getFullYear()} \u5415\u4e1c\u94f6`}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
