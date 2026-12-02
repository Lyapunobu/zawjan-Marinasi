import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    FileText,
    HeartHandshake,
    Lock,
    Shield,
    ShieldCheck,
    UserRoundCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { chat } from '@/routes';

export type IdentityStatus =
    | 'not_started'
    | 'submitting'
    | 'automated_check'
    | 'needs_manual_review'
    | 'approved'
    | 'rejected'
    | 'unavailable';

export type CvStatus = 'not_started' | 'draft' | 'published';

export type PendampingStatus =
    | 'not_invited'
    | 'sent'
    | 'accepted'
    | 'declined'
    | 'expired';

export type TaarufSlotStatus =
    | 'none'
    | 'awaiting_pendamping'
    | 'active'
    | 'paused';

type DashboardUrls = {
    onboarding?: string;
    verification?: string;
    cv?: string;
    pendamping?: string;
    catalog?: string;
    requests?: string;
    approvals?: string;
    room?: string;
    privacy?: string;
    security?: string;
};

type Props = {
    identityStatus?: IdentityStatus;
    cvStatus?: CvStatus;
    pendampingStatus?: PendampingStatus;
    taarufStatus?: TaarufSlotStatus;
    incomingRequestsCount?: number;
    outgoingRequestsCount?: number;
    urls?: DashboardUrls;
};

type NextActionConfig = {
    title: string;
    body: string;
    cta: string;
    href?: string;
};

function resolveNextAction({
    identityStatus,
    cvStatus,
    pendampingStatus,
    taarufStatus,
    incomingRequestsCount,
    urls,
}: Required<Omit<Props, 'urls'>> & { urls?: DashboardUrls }): NextActionConfig {
    if (
        identityStatus === 'automated_check' ||
        identityStatus === 'needs_manual_review' ||
        identityStatus === 'submitting'
    ) {
        return {
            title: 'Identitas dan usia Anda sedang ditinjau',
            body: "Anda masih dapat melengkapi draf CV ta'aruf, namun belum dapat melihat katalog calon hingga pemeriksaan selesai.",
            cta: 'Lihat status verifikasi',
            href: urls?.verification ?? urls?.onboarding,
        };
    }

    if (identityStatus === 'rejected') {
        return {
            title: 'Verifikasi identitas perlu diperbaiki',
            body: 'Unggah ulang dokumen identitas dengan jelas agar akun Anda dapat melanjutkan ke tahap berikutnya.',
            cta: 'Perbaiki dokumen',
            href: urls?.verification ?? urls?.onboarding,
        };
    }

    if (identityStatus === 'unavailable') {
        return {
            title: 'Layanan verifikasi sementara tidak tersedia',
            body: 'Progres akun Anda tetap tersimpan. Anda dapat melengkapi CV sambil menunggu layanan kembali normal.',
            cta: 'Lihat persiapan akun',
            href: urls?.onboarding,
        };
    }

    if (identityStatus !== 'approved') {
        return {
            title: 'Selesaikan verifikasi identitas dan usia',
            body: 'Katalog calon dan pengajuan ta’aruf terbuka setelah identitas dan batas usia minimal terverifikasi.',
            cta: 'Mulai verifikasi',
            href: urls?.verification ?? urls?.onboarding,
        };
    }

    if (cvStatus !== 'published') {
        return {
            title:
                cvStatus === 'draft'
                    ? "Lanjutkan draf CV ta'aruf Anda"
                    : "Lengkapi CV ta'aruf Anda",
            body: 'Biodata terstruktur membantu calon peserta dan pendamping memahami kesiapan serta tujuan pernikahan Anda.',
            cta: cvStatus === 'draft' ? 'Lanjutkan CV' : 'Isi CV sekarang',
            href: urls?.cv ?? urls?.onboarding,
        };
    }

    if (pendampingStatus !== 'accepted') {
        if (pendampingStatus === 'sent') {
            return {
                title: 'Menunggu persetujuan pendamping',
                body: 'Undangan telah dikirim. Perkenalan dapat dimulai setelah Pendamping Ta’aruf Anda menerima penunjukan.',
                cta: 'Cek status pendamping',
                href: urls?.pendamping ?? urls?.onboarding,
            };
        }

        return {
            title: "Undang Pendamping Ta'aruf Anda",
            body: 'Setiap peserta wajib memiliki pendamping dewasa (18+) yang terverifikasi sebelum mengajukan atau menerima ta’aruf.',
            cta: 'Undang pendamping',
            href: urls?.pendamping ?? urls?.onboarding,
        };
    }

    if (taarufStatus === 'paused') {
        return {
            title: "Ruang ta'aruf sedang dijeda",
            body: 'Pengiriman pesan ditangguhkan sementara. Periksa status pendamping atau ruang percakapan untuk informasi selanjutnya.',
            cta: 'Buka detail ruang',
            href: urls?.room ?? chat().url,
        };
    }

    if (taarufStatus === 'active') {
        return {
            title: "Lanjutkan percakapan ta'aruf",
            body: 'Ruang empat anggota bersama kedua pendamping telah aktif.',
            cta: 'Masuk ke ruang obrolan',
            href: urls?.room ?? chat().url,
        };
    }

    if (taarufStatus === 'awaiting_pendamping') {
        return {
            title: 'Menunggu persetujuan kedua pendamping',
            body: 'Reservasi eksklusif telah dimulai. Percakapan terbuka setelah kedua Pendamping Ta’aruf memberi persetujuan.',
            cta: 'Pantau persetujuan',
            href: urls?.approvals ?? urls?.requests,
        };
    }

    if (incomingRequestsCount > 0) {
        return {
            title: `Ada ${incomingRequestsCount} pengajuan ta'aruf masuk`,
            body: 'Tinjau biodata pengajuan yang masuk. Menerima pengajuan akan mengaktifkan satu reservasi eksklusif.',
            cta: 'Tinjau pengajuan',
            href: urls?.requests,
        };
    }

    return {
        title: 'Akun Anda siap untuk mencari calon',
        body: 'Jelajahi katalog kandidat sesuai preferensi Anda dengan tenang dan penuh pertimbangan.',
        cta: 'Buka katalog calon',
        href: urls?.catalog,
    };
}

function getIdentityBadge(status: IdentityStatus): {
    label: string;
    tone: 'done' | 'pending' | 'todo';
} {
    if (status === 'approved') {
        return { label: 'Terverifikasi', tone: 'done' };
    }
    if (
        status === 'submitting' ||
        status === 'automated_check' ||
        status === 'needs_manual_review'
    ) {
        return { label: 'Menunggu tinjauan', tone: 'pending' };
    }
    if (status === 'rejected') {
        return { label: 'Perlu perbaikan', tone: 'pending' };
    }
    if (status === 'unavailable') {
        return { label: 'Tidak tersedia', tone: 'todo' };
    }
    return { label: 'Belum dimulai', tone: 'todo' };
}

function getCvBadge(status: CvStatus): {
    label: string;
    tone: 'done' | 'pending' | 'todo';
} {
    if (status === 'published') {
        return { label: 'Terbit', tone: 'done' };
    }
    if (status === 'draft') {
        return { label: 'Draf tersimpan', tone: 'pending' };
    }
    return { label: 'Belum diisi', tone: 'todo' };
}

function getPendampingBadge(status: PendampingStatus): {
    label: string;
    tone: 'done' | 'pending' | 'todo';
} {
    if (status === 'accepted') {
        return { label: 'Diterima', tone: 'done' };
    }
    if (status === 'sent') {
        return { label: 'Menunggu persetujuan', tone: 'pending' };
    }
    if (status === 'declined') {
        return { label: 'Ditolak', tone: 'todo' };
    }
    if (status === 'expired') {
        return { label: 'Kedaluwarsa', tone: 'todo' };
    }
    return { label: 'Belum diundang', tone: 'todo' };
}

function getSlotBadge(status: TaarufSlotStatus): {
    label: string;
    tone: 'done' | 'pending' | 'todo';
} {
    if (status === 'active') {
        return { label: 'Aktif (1 eksklusif)', tone: 'done' };
    }
    if (status === 'awaiting_pendamping' || status === 'paused') {
        return {
            label:
                status === 'paused'
                    ? 'Dijeda'
                    : 'Menunggu persetujuan pendamping',
            tone: 'pending',
        };
    }
    return { label: 'Tersedia (0 aktif)', tone: 'todo' };
}

function StatusPill({
    tone,
    label,
}: {
    tone: 'done' | 'pending' | 'todo';
    label: string;
}) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                tone === 'done' && 'bg-[#E8F5EE] text-[#137547]',
                tone === 'pending' && 'bg-[#FEF3C7] text-[#92400E]',
                tone === 'todo' && 'bg-[#F1F5F9] text-[#475569]',
            )}
        >
            {tone === 'done' && (
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
            )}
            {tone === 'pending' && (
                <Clock className="size-3.5" aria-hidden="true" />
            )}
            {label}
        </span>
    );
}

export default function Dashboard({
    identityStatus = 'not_started',
    cvStatus = 'not_started',
    pendampingStatus = 'not_invited',
    taarufStatus = 'none',
    incomingRequestsCount = 0,
    outgoingRequestsCount = 0,
    urls,
}: Props) {
    const { auth } = usePage().props;
    const displayName = auth.user?.name?.trim() || 'Peserta';

    const nextAction = resolveNextAction({
        identityStatus,
        cvStatus,
        pendampingStatus,
        taarufStatus,
        incomingRequestsCount,
        outgoingRequestsCount,
        urls,
    });

    const statusPanels = [
        {
            title: 'Verifikasi identitas',
            badge: getIdentityBadge(identityStatus),
            icon: ShieldCheck,
        },
        {
            title: "CV ta'aruf",
            badge: getCvBadge(cvStatus),
            icon: FileText,
        },
        {
            title: 'Pendamping',
            badge: getPendampingBadge(pendampingStatus),
            icon: UserRoundCheck,
        },
        {
            title: "Slot ta'aruf eksklusif",
            badge: getSlotBadge(taarufStatus),
            icon: HeartHandshake,
        },
    ];

    const quickLinks = [
        {
            label: 'CV Saya',
            description: 'Kelola biodata dan kesiapan menikah Anda.',
            href: urls?.cv,
            icon: FileText,
        },
        {
            label: 'Pendamping Saya',
            description: 'Lihat status undangan dan penunjukan pendamping.',
            href: urls?.pendamping,
            icon: UserRoundCheck,
        },
        {
            label: 'Privasi & Keamanan',
            description: 'Atur izin foto, kata sandi, dan kontrol keamanan.',
            href: urls?.privacy ?? urls?.security ?? '/settings/security',
            icon: Lock,
        },
    ];

    return (
        <>
            <Head title="Beranda Peserta" />

            <div className="mx-auto flex max-w-5xl flex-col gap-6 text-[#0F172A]">
                <header>
                    <p className="text-sm font-semibold tracking-wide text-[#137547] uppercase">
                        Beranda peserta
                    </p>
                    <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#093721]">
                        Assalamu&apos;alaikum, {displayName}
                    </h1>
                </header>

                <section
                    aria-labelledby="next-action-title"
                    className="rounded-[16px] bg-[#093721] p-6 text-white shadow-xs"
                >
                    <p className="text-sm font-semibold text-[#E8F5EE]">
                        Langkah berikutnya
                    </p>
                    <h2
                        id="next-action-title"
                        className="mt-1 text-xl font-semibold text-white md:text-2xl"
                    >
                        {nextAction.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
                        {nextAction.body}
                    </p>

                    {nextAction.href ? (
                        <Link
                            href={nextAction.href}
                            className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-white px-5 text-sm font-semibold text-[#093721] transition-colors hover:bg-[#E8F5EE] focus-visible:ring-[3px] focus-visible:ring-white/50 focus-visible:outline-none"
                        >
                            {nextAction.cta}
                            <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                    ) : (
                        <span className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-white/20 bg-white/10 px-4 text-sm font-medium text-white/90">
                            {nextAction.cta} · menunggu aktivasi rute
                        </span>
                    )}
                </section>

                <section aria-labelledby="status-summary-title">
                    <h2
                        id="status-summary-title"
                        className="mb-3 text-lg font-semibold text-[#093721]"
                    >
                        Ringkasan status akun
                    </h2>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {statusPanels.map((panel) => {
                            const Icon = panel.icon;
                            return (
                                <div
                                    key={panel.title}
                                    className="flex flex-col justify-between gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-4 shadow-xs"
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-semibold text-[#0F172A]">
                                            {panel.title}
                                        </span>
                                        <Icon
                                            className="size-4 shrink-0 text-[#137547]"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div>
                                        <StatusPill
                                            tone={panel.badge.tone}
                                            label={panel.badge.label}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-4 shadow-xs">
                            <p className="text-2xl font-bold text-[#093721]">
                                {incomingRequestsCount}
                            </p>
                            <p className="text-sm text-[#475569]">
                                Pengajuan masuk
                            </p>
                        </div>
                        <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-4 shadow-xs">
                            <p className="text-2xl font-bold text-[#093721]">
                                {outgoingRequestsCount}
                            </p>
                            <p className="text-sm text-[#475569]">
                                Pengajuan keluar
                            </p>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="quick-links-title">
                    <h2
                        id="quick-links-title"
                        className="mb-3 text-lg font-semibold text-[#093721]"
                    >
                        Pintasan akun
                    </h2>
                    <ul className="grid gap-3 sm:grid-cols-3">
                        {quickLinks.map((item) => {
                            const Icon = item.icon;
                            const content = (
                                <>
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#E8F5EE] text-[#137547]">
                                        <Icon
                                            className="size-5"
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-sm font-semibold text-[#0F172A]">
                                            {item.label}
                                        </span>
                                        <span className="mt-0.5 block text-xs leading-relaxed text-[#475569]">
                                            {item.description}
                                        </span>
                                    </span>
                                </>
                            );

                            return (
                                <li key={item.label}>
                                    {item.href ? (
                                        <Link
                                            href={item.href}
                                            className="flex min-h-[44px] items-start gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-4 shadow-xs transition-colors hover:border-[#137547] focus-visible:ring-[3px] focus-visible:ring-[#137547]/30 focus-visible:outline-none"
                                        >
                                            {content}
                                        </Link>
                                    ) : (
                                        <div className="flex min-h-[44px] items-start gap-3 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                                            {content}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </section>

                <aside className="flex items-start gap-3 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#475569]">
                    <Shield
                        className="mt-0.5 size-4 shrink-0 text-[#137547]"
                        aria-hidden="true"
                    />
                    <p>
                        Status yang ditampilkan mengikuti data akun terbaru dari
                        server. Verifikasi identitas tidak membuktikan status
                        perkawinan maupun hubungan keluarga dengan pendamping.
                    </p>
                </aside>
            </div>
        </>
    );
}
