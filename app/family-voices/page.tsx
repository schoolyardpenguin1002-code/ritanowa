import type { Metadata } from "next";
import { HeartHandshake } from "lucide-react";
import Link from "next/link";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { SubpageHeader } from "@/components/SubpageHeader";
export const metadata: Metadata = { alternates: { canonical: "/family-voices" }, robots: { index: false, follow: true }, title: "ご家族の声", description: "りたのわをご利用いただいているご家族の声。" };
export default function FamilyVoicesPage() {
 return <SiteLayout><SubpageHeader title="ご家族の声" description="ご利用いただいているご家族からのメッセージ。" /><section className="mx-auto max-w-3xl px-4 py-10 md:py-16"><div className="rounded-3xl bg-[#f5eee5] p-6 text-center dark:bg-card sm:p-10"><HeartHandshake aria-hidden className="mx-auto mb-4 size-12 text-[#789477]" strokeWidth={1.5}/><div className="rounded-2xl bg-card p-5 sm:p-8"><h2 className="text-xl font-bold">現在、掲載準備中です。</h2><p className="mt-4 leading-relaxed text-muted-foreground">ご家族からいただいたお声を、掲載の同意をいただいたうえで順次ご紹介していきます。</p></div></div><p className="mt-8 text-center"><Link href="/contact" className="inline-flex min-h-12 items-center rounded-full bg-[#e3eadb] px-6 font-semibold text-[#52694f]">お問い合わせ</Link></p></section></SiteLayout>;
}