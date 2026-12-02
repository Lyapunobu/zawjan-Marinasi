import { Form, Head, Link } from '@inertiajs/react';
import { MailCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { home, logout } from '@/routes';

function ZawjanWordmark({
    className,
    inverse = false,
}: {
    className?: string;
    inverse?: boolean;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-2 font-serif text-2xl font-semibold tracking-tight',
                inverse ? 'text-white' : 'text-[#093721]',
                className,
            )}
        >
            <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
                <rect
                    width="32"
                    height="32"
                    rx="8"
                    fill="currentColor"
                    className={inverse ? 'text-white/15' : 'text-[#137547]'}
                />
                <path
                    d="M10 10h12L10 22h12"
                    stroke="#fff"
                    strokeWidth="2.6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            Zawjan
        </span>
    );
}

function VerifyEmailAuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-dvh bg-[#F8FAFC] text-[#0F172A]">
            <div className="mx-auto grid min-h-dvh max-w-6xl lg:grid-cols-2">
                <div className="hidden flex-col justify-between bg-[#093721] p-10 text-white lg:flex">
                    <Link
                        href={home()}
                        className="inline-flex w-fit items-center rounded-[12px] focus-visible:ring-[3px] focus-visible:ring-white/40 focus-visible:outline-none"
                    >
                        <ZawjanWordmark inverse />
                    </Link>
                    <div>
                        <p className="font-serif text-4xl leading-tight text-white">
                            Saling mengenal, dengan tenang.
                        </p>
                        <p className="mt-3 text-white/75">
                            Hangat · Terjaga · Terarah
                        </p>
                    </div>
                    <p className="text-sm text-white/60">
                        Zawjan tidak melangsungkan akad nikah dan bukan layanan
                        KUA.
                    </p>
                </div>

                <main
                    id="main"
                    className="flex flex-col px-4 py-8 sm:px-8 lg:justify-center lg:px-14"
                >
                    <Link
                        href={home()}
                        className="mb-8 inline-flex w-fit items-center rounded-[12px] focus-visible:ring-[3px] focus-visible:ring-[#137547]/40 focus-visible:outline-none lg:hidden"
                    >
                        <ZawjanWordmark />
                    </Link>
                    <div className="mx-auto w-full max-w-md">{children}</div>
                </main>
            </div>
        </div>
    );
}

export default function VerifyEmail({ status }: { status?: string }) {
    return (
        <>
            <Head title="Konfirmasi email" />

            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-[#E8F5EE] text-[#137547]">
                <MailCheck className="size-6" aria-hidden="true" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#093721]">
                Periksa email Anda
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                Kami telah mengirim tautan konfirmasi ke alamat email Anda.
                Konfirmasi email merupakan langkah awal akun sebelum Anda
                melanjutkan ke tahap verifikasi identitas.
            </p>

            {status === 'verification-link-sent' && (
                <div
                    role="status"
                    className="mt-5 rounded-[12px] border border-[#137547]/25 bg-[#E8F5EE] px-4 py-3 text-sm font-medium text-[#093721]"
                >
                    Tautan konfirmasi baru telah dikirim ke alamat email yang
                    Anda daftarkan.
                </div>
            )}

            <Form
                action="/email/verification-notification"
                method="post"
                className="mt-6 flex flex-col gap-4"
            >
                {({ processing }) => (
                    <>
                        <Button
                            type="submit"
                            size="lg"
                            className="min-h-[44px] w-full rounded-[12px] bg-[#137547] text-base font-semibold text-white shadow-xs hover:bg-[#0F5E39] focus-visible:border-[#093721] focus-visible:ring-[#137547]/40"
                            disabled={processing}
                        >
                            {processing && <Spinner />}
                            Kirim ulang tautan konfirmasi
                        </Button>

                        <div className="flex justify-center">
                            <TextLink
                                href={logout()}
                                as="button"
                                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[12px] px-4 text-sm font-semibold text-[#137547] no-underline hover:underline focus-visible:ring-[3px] focus-visible:ring-[#137547]/30 focus-visible:outline-none"
                            >
                                Keluar
                            </TextLink>
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

VerifyEmail.layout = (page: ReactNode) => (
    <VerifyEmailAuthLayout>{page}</VerifyEmailAuthLayout>
);
