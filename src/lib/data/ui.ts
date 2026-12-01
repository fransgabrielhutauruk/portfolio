import type { Locale } from '$lib/stores/i18n.svelte';

export interface UiText {
	meta: {
		title: string;
		description: string;
	};
	nav: {
		items: {
			about: string;
			experience: string;
			work: string;
			capabilities: string;
			certifications: string;
			contact: string;
		};
		primaryAria: string;
		mobileAria: string;
		openMenuAria: string;
		closeMenuAria: string;
		languageSwitcherAria: string;
	};
	hero: {
		sectionAria: string;
		ctaConnect: string;
		openToWork: string;
		directConnectLabel: string;
		portraitAltPrefix: string;
	};
	about: {
		sectionAriaPrefix: string;
		heading: string;
		relocateBadge: string;
		briefProfileLabel: string;
		focusTags: string[];
		educationBadge: string;
		gpaLabel: string;
		languagesTitle: string;
		readingsLabel: string;
	};
	experience: {
		sectionAria: string;
		heading: string;
		subtitle: string;
		responsibilitiesHeading: string;
	};
	work: {
		sectionAria: string;
		heading: string;
		subtitle: string;
		slideLabel: string;
		prevAria: string;
		nextAria: string;
		carouselAria: string;
		goToSlidePrefix: string;
	};
	capabilities: {
		sectionAria: string;
		heading: string;
	};
	certifications: {
		sectionAria: string;
		heading: string;
		subtitle: string;
		slideLabel: string;
		instructorLabel: string;
		viewCertificate: string;
		prevAria: string;
		nextAria: string;
		carouselAria: string;
		goToSlidePrefix: string;
	};
	contact: {
		headingLead: string;
		headingHighlight: string;
		availabilityPrefix: string;
		availabilityHighlight: string;
		availabilitySuffix: string;
		whatsappCta: string;
		emailCopiedPrefix: string;
		downloadCvLabel: string;
		backToTop: string;
	};
}

export const uiByLocale: Record<Locale, UiText> = {
	en: {
		meta: {
			title: 'Frans — Full-Stack Web Developer',
			description:
				'Official portfolio of Frans Gabriel Hutauruk (S.Tr.Kom.), Fresh Graduate Full-Stack Web Developer from Politeknik Caltex Riau (GPA 3.93/4.00) specializing in PHP/Laravel, JavaScript/TypeScript, and SQL & NoSQL databases.'
		},
		nav: {
			items: {
				about: 'About',
				experience: 'Experience',
				work: 'Work',
				capabilities: 'Capabilities',
				certifications: 'Certifications',
				contact: 'Contact'
			},
			primaryAria: 'Primary',
			mobileAria: 'Mobile',
			openMenuAria: 'Open navigation menu',
			closeMenuAria: 'Close navigation menu',
			languageSwitcherAria: 'Language switcher'
		},
		hero: {
			sectionAria: 'Hero Introduction',
			ctaConnect: "Let's Connect",
			openToWork: 'Open To Work',
			directConnectLabel: '/ DIRECT CONNECT',
			portraitAltPrefix: 'Portrait of'
		},
		about: {
			sectionAriaPrefix: 'About',
			heading: 'ABOUT',
			relocateBadge: 'Open to Relocate',
			briefProfileLabel: '/ BRIEF PROFILE',
			focusTags: ['Full-Stack', 'System Design', 'Business Process', 'Maintainable Code', 'Collaboration'],
			educationBadge: 'EDUCATION',
			gpaLabel: 'CGPA',
			languagesTitle: 'Languages & Communication',
			readingsLabel: '/ READINGS & ENGINEERING REFERENCES'
		},
		experience: {
			sectionAria: 'Professional & Internship Experience',
			heading: 'EXPERIENCE',
			subtitle: 'Professional journey building production applications and collaborating in industry engineering environments.',
			responsibilitiesHeading: 'Responsibilities & Key Contributions'
		},
		work: {
			sectionAria: 'Selected Projects',
			heading: 'SELECTED WORK',
			subtitle: 'A curated selection of production-ready Full-Stack web applications designed and built end-to-end.',
			slideLabel: 'SLIDE',
			prevAria: 'Previous project',
			nextAria: 'Next project',
			carouselAria: 'Selected projects showcase',
			goToSlidePrefix: 'Go to project slide'
		},
		capabilities: {
			sectionAria: 'Capabilities & Tech Stack',
			heading: 'CAPABILITIES & TECH STACK'
		},
		certifications: {
			sectionAria: 'Certifications & Training',
			heading: 'CERTIFICATIONS & TRAINING',
			subtitle: 'National professional competency validation and intensive technical training to uphold software engineering standards.',
			slideLabel: 'SLIDE',
			instructorLabel: 'Instructor',
			viewCertificate: 'View Certificate',
			prevAria: 'Previous certification',
			nextAria: 'Next certification',
			carouselAria: 'Certifications and training list',
			goToSlidePrefix: 'Go to certification slide'
		},
		contact: {
			headingLead: "LET'S",
			headingHighlight: 'CONNECT',
			availabilityPrefix: 'I am currently open to ',
			availabilityHighlight: 'Full-Time',
			availabilitySuffix: ' opportunities.',
			whatsappCta: 'Chat on WhatsApp',
			emailCopiedPrefix: 'Email Copied',
			downloadCvLabel: 'Download CV (PDF)',
			backToTop: 'Back to top'
		}
	},
	id: {
		meta: {
			title: 'Frans — Full-Stack Web Developer',
			description:
				'Portfolio resmi Frans Gabriel Hutauruk (S.Tr.Kom.), Fresh Graduate Full-Stack Web Developer dari Politeknik Caltex Riau (IPK 3.93/4.00) dengan spesialisasi ekosistem PHP/Laravel, JavaScript/TypeScript, dan Database SQL & NoSQL.'
		},
		nav: {
			items: {
				about: 'Tentang',
				experience: 'Pengalaman',
				work: 'Proyek',
				capabilities: 'Keahlian',
				certifications: 'Sertifikasi',
				contact: 'Kontak'
			},
			primaryAria: 'Utama',
			mobileAria: 'Mobile',
			openMenuAria: 'Buka menu navigasi',
			closeMenuAria: 'Tutup menu navigasi',
			languageSwitcherAria: 'Pilihan bahasa'
		},
		hero: {
			sectionAria: 'Perkenalan Utama',
			ctaConnect: 'Mari Terhubung',
			openToWork: 'Siap Bekerja',
			directConnectLabel: '/ KONEKSI LANGSUNG',
			portraitAltPrefix: 'Potret'
		},
		about: {
			sectionAriaPrefix: 'Tentang',
			heading: 'TENTANG SAYA',
			relocateBadge: 'Bersedia Relokasi',
			briefProfileLabel: '/ PROFIL SINGKAT',
			focusTags: ['Full-Stack', 'Desain Sistem', 'Proses Bisnis', 'Kode Terstruktur', 'Kolaborasi'],
			educationBadge: 'PENDIDIKAN',
			gpaLabel: 'IPK',
			languagesTitle: 'Bahasa & Komunikasi',
			readingsLabel: '/ BACAAN & REFERENSI REKAYASA'
		},
		experience: {
			sectionAria: 'Pengalaman Profesional & Magang',
			heading: 'PENGALAMAN',
			subtitle: 'Perjalanan profesional dalam mengembangkan aplikasi dan berkolaborasi di lingkungan industri.',
			responsibilitiesHeading: 'Tanggung Jawab & Kontribusi Utama'
		},
		work: {
			sectionAria: 'Proyek Pilihan',
			heading: 'PROYEK PILIHAN',
			subtitle: 'Kumpulan aplikasi web Full-Stack siap produksi yang dirancang dan dikembangkan secara end-to-end.',
			slideLabel: 'SLIDE',
			prevAria: 'Proyek sebelumnya',
			nextAria: 'Proyek selanjutnya',
			carouselAria: 'Daftar proyek pilihan',
			goToSlidePrefix: 'Ke slide proyek'
		},
		capabilities: {
			sectionAria: 'Keahlian & Tech Stack',
			heading: 'KEAHLIAN & TECH STACK'
		},
		certifications: {
			sectionAria: 'Sertifikasi & Pelatihan',
			heading: 'SERTIFIKASI & PELATIHAN',
			subtitle: 'Validasi kompetensi profesi nasional serta pelatihan teknis intensif untuk menjaga standar rekayasa perangkat lunak.',
			slideLabel: 'SLIDE',
			instructorLabel: 'Instruktur',
			viewCertificate: 'Lihat Sertifikat',
			prevAria: 'Sertifikasi sebelumnya',
			nextAria: 'Sertifikasi selanjutnya',
			carouselAria: 'Daftar sertifikasi dan pelatihan',
			goToSlidePrefix: 'Ke slide sertifikasi'
		},
		contact: {
			headingLead: 'MARI',
			headingHighlight: 'TERHUBUNG',
			availabilityPrefix: 'Saya terbuka untuk kesempatan kerja ',
			availabilityHighlight: 'Full-Time',
			availabilitySuffix: '.',
			whatsappCta: 'Chat WhatsApp',
			emailCopiedPrefix: 'Email Disalin',
			downloadCvLabel: 'Unduh CV (PDF)',
			backToTop: 'Kembali ke atas'
		}
	}
};

export function getUiText(locale: Locale): UiText {
	return uiByLocale[locale];
}
