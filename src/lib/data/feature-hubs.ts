import { navGroups } from './trade';

export type LocalizedCopy = {
	id: string;
	en: string;
};

export type FeatureHubItem = {
	label: string;
	href: string;
	description: LocalizedCopy;
};

export type FeatureHub = {
	label: string;
	href: string;
	eyebrow: LocalizedCopy;
	headline: LocalizedCopy;
	description: LocalizedCopy;
	items: FeatureHubItem[];
};

const itemDescriptions: Record<string, LocalizedCopy> = {
	'Business Profile': {
		id: 'Lengkapi identitas usaha, legalitas, sertifikasi, dan informasi perusahaan sebagai fondasi proses ekspor.',
		en: 'Complete business identity, legal documents, certifications, and company information as the foundation of export operations.'
	},
	'Trade Projects': {
		id: 'Kelola setiap proyek ekspor dari tahap persiapan, negosiasi, pemenuhan dokumen, hingga pengiriman.',
		en: 'Manage each export project from preparation and negotiation through documentation and shipment.'
	},
	Products: {
		id: 'Susun master data produk, spesifikasi, kemasan, HS Code, sertifikasi, dan kesiapan produk untuk pasar tujuan.',
		en: 'Structure product master data, specifications, packaging, HS codes, certifications, and market readiness.'
	},
	'Export Analysis': {
		id: 'Analisis potensi produk dan negara tujuan berdasarkan regulasi, hambatan, peluang, serta tingkat keyakinan data.',
		en: 'Analyze product and destination potential using regulations, barriers, opportunities, and data confidence.'
	},
	Markets: {
		id: 'Bandingkan pasar tujuan, tren permintaan, tingkat kompleksitas kepatuhan, dan potensi margin ekspor.',
		en: 'Compare destination markets, demand trends, compliance complexity, and export margin potential.'
	},
	Catalogs: {
		id: 'Buat katalog siap buyer berisi deskripsi, MOQ, harga, spesifikasi, visual produk, dan target pasar.',
		en: 'Create buyer-ready catalogs with descriptions, MOQ, pricing, specifications, product visuals, and target markets.'
	},
	Buyers: {
		id: 'Kelola prospek dan buyer aktif, profil perusahaan, minat produk, nilai potensi, dan tindak lanjut berikutnya.',
		en: 'Manage prospects and active buyers, company profiles, product interests, potential value, and next actions.'
	},
	'Buyer Requests': {
		id: 'Pantau permintaan masuk dari buyer, kebutuhan produk, jumlah, negara tujuan, tenggat, dan status penanganannya.',
		en: 'Track incoming buyer requests, product needs, quantities, destinations, deadlines, and handling status.'
	},
	Suppliers: {
		id: 'Kelola pemasok, kapasitas produksi, sertifikasi, kualitas, lead time, risiko, dan kesiapan pemenuhan pesanan.',
		en: 'Manage suppliers, production capacity, certifications, quality, lead time, risk, and order fulfillment readiness.'
	},
	Forwarders: {
		id: 'Kelola mitra logistik, rute spesialisasi, layanan freight, tarif, validitas penawaran, dan kinerja pengiriman.',
		en: 'Manage logistics partners, specialist routes, freight services, rates, quote validity, and shipment performance.'
	},
	RFQ: {
		id: 'Buat dan kelola Request for Quotation untuk mencocokkan kebutuhan buyer dengan supplier yang paling sesuai.',
		en: 'Create and manage Requests for Quotation to match buyer needs with the most suitable suppliers.'
	},
	Quotations: {
		id: 'Susun penawaran harga, incoterm, margin, rincian biaya, masa berlaku, dan proses persetujuan untuk buyer.',
		en: 'Prepare quotations with pricing, Incoterms, margins, cost details, validity periods, and buyer approvals.'
	},
	Costing: {
		id: 'Hitung EXW, FOB, CIF, DAP, freight, biaya tujuan, pajak, kurs, dan margin untuk menentukan harga ekspor.',
		en: 'Calculate EXW, FOB, CIF, DAP, freight, destination charges, taxes, exchange rates, and export margins.'
	},
	Orders: {
		id: 'Kelola sales order yang telah disepakati, item produk, nilai transaksi, termin pembayaran, dan kesiapan eksekusi.',
		en: 'Manage agreed sales orders, product lines, transaction value, payment terms, and execution readiness.'
	},
	Payments: {
		id: 'Pantau deposit, jatuh tempo, pembayaran tertunda, risiko pembayaran, dan status pelunasan setiap transaksi.',
		en: 'Track deposits, due dates, pending payments, payment risks, and settlement status for each transaction.'
	},
	Compliance: {
		id: 'Periksa HS classification, regulasi, label, sertifikat, bukti kepatuhan, dan blocker sebelum transaksi dilanjutkan.',
		en: 'Review HS classification, regulations, labeling, certificates, evidence, and blockers before transactions proceed.'
	},
	Tasks: {
		id: 'Atur pekerjaan operasional, PIC, prioritas, deadline, dependensi, dan status penyelesaian di seluruh workspace.',
		en: 'Organize operational work, owners, priorities, deadlines, dependencies, and completion status across the workspace.'
	},
	Documents: {
		id: 'Kelola invoice, packing list, COO, laporan lab, asuransi, versi dokumen, dan hasil validasi otomatis.',
		en: 'Manage invoices, packing lists, COO, lab reports, insurance, document versions, and automated validation results.'
	},
	Shipments: {
		id: 'Pantau booking, bea cukai, loading, perjalanan, ETA, milestone, container, dan exception pada pengiriman.',
		en: 'Track bookings, customs, loading, transit, ETA, milestones, containers, and shipment exceptions.'
	},
	Analytics: {
		id: 'Lihat metrik utama performa ekspor, pipeline, kesiapan, risiko, pembayaran, dan tren operasional.',
		en: 'View key export performance metrics, pipeline, readiness, risk, payments, and operational trends.'
	},
	Reports: {
		id: 'Buat laporan manajemen dan operasional untuk proyek, pipeline, kepatuhan, transaksi, dan performa ekspor.',
		en: 'Generate management and operational reports for projects, pipeline, compliance, transactions, and export performance.'
	},
	'Audit Log': {
		id: 'Telusuri riwayat perubahan, aktivitas pengguna, persetujuan, event sistem, dan jejak keputusan penting.',
		en: 'Trace change history, user activity, approvals, system events, and important decision trails.'
	},
	Team: {
		id: 'Kelola anggota tim, peran, tanggung jawab, akses workspace, dan koordinasi proses ekspor.',
		en: 'Manage team members, roles, responsibilities, workspace access, and export process coordination.'
	},
	Calendar: {
		id: 'Satukan milestone proyek, deadline dokumen, jadwal follow-up, meeting, dan agenda operasional ekspor.',
		en: 'Unify project milestones, document deadlines, follow-ups, meetings, and export operations schedules.'
	},
	Messages: {
		id: 'Kelola komunikasi buyer, supplier, forwarder, dan tim internal dengan konteks proyek yang tetap terhubung.',
		en: 'Manage buyer, supplier, forwarder, and internal communications while keeping project context connected.'
	},
	Chat: {
		id: 'Gunakan ruang percakapan cepat untuk koordinasi internal dan dukungan keputusan di dalam workspace.',
		en: 'Use fast conversation spaces for internal coordination and decision support within the workspace.'
	},
	Files: {
		id: 'Simpan dan temukan dokumen kerja, lampiran, materi katalog, bukti, serta aset proyek dalam satu tempat.',
		en: 'Store and find working documents, attachments, catalog materials, evidence, and project assets in one place.'
	},
	Notifications: {
		id: 'Pantau pemberitahuan penting tentang blocker, deadline, approval, pesan baru, dan perubahan status proses.',
		en: 'Track important alerts for blockers, deadlines, approvals, new messages, and process status changes.'
	},
	Automations: {
		id: 'Otomatiskan pengingat, validasi, eskalasi, pengecekan status, dan pekerjaan berulang pada alur ekspor.',
		en: 'Automate reminders, validation, escalation, status checks, and repetitive work across export workflows.'
	},
	Integrations: {
		id: 'Hubungkan MauEkspor dengan layanan eksternal untuk sinkronisasi data dan memperluas alur kerja operasional.',
		en: 'Connect MauEkspor with external services to synchronize data and extend operational workflows.'
	},
	Templates: {
		id: 'Gunakan template siap pakai untuk dokumen, pesan, proses, dan kebutuhan operasional yang sering berulang.',
		en: 'Use reusable templates for documents, messages, processes, and frequently repeated operational needs.'
	},
	'Knowledge Base': {
		id: 'Simpan panduan, SOP, referensi regulasi, dan pengetahuan internal agar mudah dicari oleh seluruh tim.',
		en: 'Store guides, SOPs, regulatory references, and internal knowledge so the whole team can find them easily.'
	},
	Educational: {
		id: 'Pelajari konsep ekspor, kepatuhan, dokumen, logistik, dan praktik terbaik melalui materi pembelajaran terstruktur.',
		en: 'Learn export concepts, compliance, documents, logistics, and best practices through structured learning materials.'
	},
	Marketing: {
		id: 'Kelola materi promosi, kampanye, pesan pasar, dan aktivitas pemasaran untuk mendukung akuisisi buyer.',
		en: 'Manage promotional materials, campaigns, market messaging, and marketing activities to support buyer acquisition.'
	},
	Users: {
		id: 'Kelola akun pengguna, identitas, peran, status, dan akses ke workspace MauEkspor.',
		en: 'Manage user accounts, identities, roles, statuses, and access to the MauEkspor workspace.'
	},
	Billing: {
		id: 'Pantau paket, tagihan, penggunaan, status pembayaran, dan informasi penagihan akun.',
		en: 'Track plans, invoices, usage, payment status, and account billing information.'
	},
	Support: {
		id: 'Kelola tiket bantuan, pertanyaan pengguna, prioritas masalah, dan tindak lanjut penyelesaian.',
		en: 'Manage support tickets, user questions, issue priority, and resolution follow-up.'
	},
	'API Keys': {
		id: 'Kelola kredensial API untuk integrasi aman antara MauEkspor dan sistem eksternal.',
		en: 'Manage API credentials for secure integrations between MauEkspor and external systems.'
	},
	Settings: {
		id: 'Atur preferensi workspace, konfigurasi sistem, kebijakan akses, dan perilaku aplikasi.',
		en: 'Configure workspace preferences, system settings, access policies, and application behavior.'
	}
};

function navItemsFor(label: string): { label: string; href: string }[] {
	return navGroups.find((group) => group.label === label)?.items ?? [];
}

function withDescriptions(label: string): FeatureHubItem[] {
	return navItemsFor(label).map((item) => ({
		...item,
		description:
			itemDescriptions[item.label] ?? {
				id: 'Buka fitur ini untuk melanjutkan alur kerja pada modul terkait.',
				en: 'Open this feature to continue the related module workflow.'
			}
	}));
}

export const featureHubs: Record<string, FeatureHub> = {
	'trade-operations': {
		label: 'Trade Operations',
		href: '/trade-operations',
		eyebrow: { id: 'MODUL OPERASIONAL', en: 'OPERATIONS MODULE' },
		headline: {
			id: 'Bangun fondasi ekspor sebelum masuk ke transaksi.',
			en: 'Build your export foundation before moving into transactions.'
		},
		description: {
			id: 'Kelola profil bisnis, produk, proyek, analisis pasar, dan katalog sebagai titik awal setiap proses ekspor.',
			en: 'Manage business profiles, products, projects, market analysis, and catalogs as the starting point of every export process.'
		},
		items: withDescriptions('Trade Operations')
	},
	commercial: {
		label: 'Commercial',
		href: '/commercial',
		eyebrow: { id: 'MODUL KOMERSIAL', en: 'COMMERCIAL MODULE' },
		headline: {
			id: 'Ubah peluang pasar menjadi transaksi yang terukur.',
			en: 'Turn market opportunities into measurable transactions.'
		},
		description: {
			id: 'Kelola buyer, supplier, RFQ, quotation, costing, order, dan pembayaran dalam satu alur komersial.',
			en: 'Manage buyers, suppliers, RFQs, quotations, costing, orders, and payments in one commercial flow.'
		},
		items: withDescriptions('Commercial')
	},
	fulfillment: {
		label: 'Fulfillment',
		href: '/fulfillment',
		eyebrow: { id: 'MODUL PEMENUHAN', en: 'FULFILLMENT MODULE' },
		headline: {
			id: 'Pastikan komitmen dagang benar-benar siap dikirim.',
			en: 'Make sure every trade commitment is truly ready to ship.'
		},
		description: {
			id: 'Satukan kepatuhan, tugas, dokumen, dan pengiriman agar eksekusi ekspor tetap terkendali.',
			en: 'Bring compliance, tasks, documents, and shipments together so export execution stays under control.'
		},
		items: withDescriptions('Fulfillment')
	},
	insights: {
		label: 'Insights',
		href: '/insights',
		eyebrow: { id: 'MODUL WAWASAN', en: 'INSIGHTS MODULE' },
		headline: {
			id: 'Ubah data operasional menjadi keputusan yang lebih cepat.',
			en: 'Turn operational data into faster decisions.'
		},
		description: {
			id: 'Pantau performa, susun laporan, dan telusuri jejak aktivitas untuk memahami kondisi bisnis secara menyeluruh.',
			en: 'Monitor performance, generate reports, and trace activity history to understand the business end to end.'
		},
		items: withDescriptions('Insights')
	},
	workspace: {
		label: 'Workspace',
		href: '/workspace',
		eyebrow: { id: 'MODUL RUANG KERJA', en: 'WORKSPACE MODULE' },
		headline: {
			id: 'Semua alat kolaborasi dan produktivitas dalam satu ruang kerja.',
			en: 'All collaboration and productivity tools in one workspace.'
		},
		description: {
			id: 'Koordinasikan tim, komunikasi, file, otomasi, pengetahuan, edukasi, dan integrasi tanpa memecah konteks pekerjaan.',
			en: 'Coordinate teams, communication, files, automation, knowledge, learning, and integrations without breaking work context.'
		},
		items: withDescriptions('Workspace')
	},
	admin: {
		label: 'Admin',
		href: '/admin',
		eyebrow: { id: 'MODUL ADMINISTRASI', en: 'ADMINISTRATION MODULE' },
		headline: {
			id: 'Kontrol akun, akses, dukungan, dan konfigurasi sistem.',
			en: 'Control accounts, access, support, and system configuration.'
		},
		description: {
			id: 'Kelola pengguna, billing, dukungan, API key, dan pengaturan utama MauEkspor dari satu halaman.',
			en: 'Manage users, billing, support, API keys, and core MauEkspor settings from one page.'
		},
		items: withDescriptions('Admin')
	}
};

export const featureHubList = Object.values(featureHubs);
