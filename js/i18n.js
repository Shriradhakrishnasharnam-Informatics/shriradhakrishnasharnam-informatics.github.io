/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.PortalI18n = (() => {
  const LANG_KEY = 'srk_portal_lang';
  const SUPPORTED = ['en', 'hi', 'sa'];

  const PROJECTS = [
    {
      id: 'shri-sarvam',
      category: 'super-app',
      featured: true,
      color: '#D84315',
      platform: { en: 'PWA', hi: 'PWA', sa: 'PWA' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><polygon points="16 14 21 17.5 16 21 16 14" fill="currentColor"/></svg>',
      name: { en: 'Shri Sarvam', hi: 'श्री सर्वम्', sa: 'श्री सर्वम्' },
      desc: {
        en: 'Unified Super-App Shell, Ecosystem Launcher, Long-Form Video Sharing, Short-Form Vertical Clips & Microblogging & Public Discourse.',
        hi: 'एकीकृत सुपर-ऐप शेल, इकोसिस्टम लॉन्चर, दीर्घ-अवधि वीडियो साझाकरण, लघु ऊर्ध्वाधर क्लिप एवं विचार मंच (माइक्रोब्लॉगिंग)।',
        sa: 'एकीकृत-महा-अनुप्रयोग-आवरणः, परिस्थितितन्त्र-प्रचालकः, दीर्घ-चलचित्र-विभाजनम्, लघु-ऊर्ध्वाधर-चलचित्रं तथा विचार-मञ्चः।'
      }
    },
    {
      id: 'shri-panchangam',
      category: 'daily',
      color: '#C2410C',
      platform: { en: 'PWA', hi: 'PWA', sa: 'PWA' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
      name: { en: 'Shri Panchangam', hi: 'श्री पञ्चाङ्गम्', sa: 'श्री पञ्चाङ्गम्' },
      desc: {
        en: 'Offline Hindu Panchang, Muhurta, Vrat Radar & 1-Tap Sanskrit Sankalpa generation with classical stotra support.',
        hi: 'ऑफ़लाइन हिन्दू पञ्चाङ्ग, मुहूर्त, व्रत रडार एवं 1-टैप संस्कृत संकल्प निर्माण।',
        sa: 'ऑफ़लाइन-हिन्दू-पञ्चाङ्गम्, मुहूर्तः, व्रत-सूचना तथा एक-स्पर्श-संस्कृत-सङ्कल्प-निर्माणम्।'
      }
    },
    {
      id: 'shri-pratispardha',
      category: 'daily',
      color: '#1B3054',
      platform: { en: 'PWA', hi: 'PWA', sa: 'PWA' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      name: { en: 'Shri Pratispardha', hi: 'श्री प्रतिस्पर्धा', sa: 'श्री प्रतिस्पर्धा' },
      desc: {
        en: 'All-India Competitive Exam Mock Tests (UPSC, State PSC, Asst. Professor, SSC, Railway, Banking) & Form-Setu.',
        hi: 'अखिल भारतीय प्रतियोगी परीक्षा मॉक टेस्ट (UPSC, State PSC, असिस्टेंट प्रोफ़ेसर, SSC, रेलवे, बैंकिंग) एवं फ़ॉर्म-सेतु।',
        sa: 'अखिलभारतीय-प्रतियोगि-परीक्षा-अभ्यासः (UPSC, State PSC, सहायक-आचार्यः, SSC, रेल, बैङ्क) तथा पत्र-सेतुः।'
      }
    },
    {
      id: 'shri-karyalaya',
      category: 'productivity',
      color: '#0F6D66',
      platform: { en: 'PWA', hi: 'PWA', sa: 'PWA' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
      name: { en: 'Shri Karyalaya', hi: 'श्री कार्यालय', sa: 'श्री कार्यालयः' },
      desc: {
        en: 'Offline Office Suite (.docx/.odt/.xlsx/.pptx/.pdf), Universal .epub/Media Reader, ZIP Manager & Lipi-Setu.',
        hi: 'ऑफ़लाइन कार्यालय सुइट (.docx/.odt/.xlsx/.pptx/.pdf), सार्वभौमिक .epub/मीडिया रीडर, ZIP प्रबंधक एवं लिपि-सेतु।',
        sa: 'ऑफ़लाइन-कार्यालय-सङ्ग्रहः (.docx/.odt/.xlsx/.pptx/.pdf), सार्वभौम-.epub/माध्यम-वाचकः, ZIP-प्रबन्धकः लिपि-सेतुश्च।'
      }
    },
    {
      id: 'shri-vittam',
      category: 'productivity',
      color: '#8C5A08',
      platform: { en: 'PWA', hi: 'PWA', sa: 'PWA' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/></svg>',
      name: { en: 'Shri Vittam', hi: 'श्री वित्तम्', sa: 'श्री वित्तम्' },
      desc: {
        en: 'Personal Finance, Indian & Global Portfolio Manager & Printable A4 Family Wealth Legacy Dossier.',
        hi: 'व्यक्तिगत वित्त, भारतीय एवं वैश्विक पोर्टफोलियो प्रबंधक तथा A4 पारिवारिक संपत्ति विरासत दस्तावेज़।',
        sa: 'वैयक्तिक-वित्तम्, भारतीय-वैश्विक-निधि-प्रबन्धकः तथा मुद्रणीयम् A4 पारिवारिक-सम्पत्ति-दाय-दस्तावेज़म्।'
      }
    },
    {
      id: 'shri-aarogyam',
      category: 'health',
      color: '#126E4D',
      platform: { en: 'PWA', hi: 'PWA', sa: 'PWA' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
      name: { en: 'Shri Aarogyam', hi: 'श्री आरोग्यम्', sa: 'श्री आरोग्यम्' },
      desc: {
        en: 'Family Health Vault, BP/Weight/Symptom Monitoring, Medication Schedules & Diet Rules.',
        hi: 'पारिवारिक स्वास्थ्य तिजोरी, रक्तचाप/वज़न/लक्षण निगरानी, औषधि समय-सारणी एवं आहार नियम।',
        sa: 'पारिवारिक-स्वास्थ्य-कोशः, रक्तचाप-भार-लक्षण-परीक्षणम्, औषधि-क्रमः आहार-नियमाश्च।'
      }
    },
    {
      id: 'shri-anveshaka',
      category: 'systems',
      color: '#7A1F3D',
      platform: { en: 'Android + Web', hi: 'Android + Web', sa: 'Android + Web' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
      name: { en: 'Shri Anveshaka', hi: 'श्री अन्वेषक', sa: 'श्री अन्वेषकः' },
      desc: {
        en: 'Privacy-Hardened GeckoView Android/Tablet Browser with DevTools & Web Companion Toolkit.',
        hi: 'गोपनीयता-सशक्त GeckoView एंड्रॉइड/टैबलेट ब्राउज़र, DevTools एवं वेब सहचर टूलकिट सहित।',
        sa: 'गोपनीयता-दृढः GeckoView एंड्रॉइड/फलक-गवेषकः, DevTools तथा जाल-सहचर-उपकरण-सङ्ग्रहः।'
      }
    },
    {
      id: 'shri-sanganaka',
      category: 'systems',
      color: '#3D2E24',
      platform: { en: 'PWA + Cloud PC', hi: 'PWA + Cloud PC', sa: 'PWA + Cloud PC' },
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
      name: { en: 'Shri Sanganaka', hi: 'श्री संगणक', sa: 'श्री सङ्गणकः' },
      desc: {
        en: 'Offline Persistent Browser PC (PWA + WASM) & User-Owned Cloud Windows/Linux Launcher.',
        hi: 'ऑफ़लाइन स्थायी ब्राउज़र संगणक (PWA + WASM) एवं स्व-स्वामित्व क्लाउड Windows/Linux लॉन्चर।',
        sa: 'ऑफ़लाइन-स्थायी-गवेषक-सङ्गणकः (PWA + WASM) तथा स्वकीय-मेघ-Windows/Linux-प्रचालकः।'
      }
    }
  ];

  const DICT = {
    en: {
      orgName: 'Shriradhakrishnasharnam Informatics',
      orgNameShort: 'SRK Informatics',
      orgTag: 'Open-Source Digital Initiative',
      navEcosystem: 'Ecosystem',
      navArchitecture: 'Architecture',
      navGovernance: 'Governance & Licensing',
      navSupport: 'Support (Dakshina)',
      themeTitle: 'Cycle color theme (Light / Dark / Grayscale)',
      menuTitle: 'Toggle navigation menu',
      greeting: 'Jai Shri Radha Krishna',
      motto: 'शुद्धं, सुलभं, सर्वोपयोगि',
      heroTitle: 'Pure, Accessible, Open-Source Software for Everyday Life',
      heroMission: 'Shriradhakrishnasharnam Informatics is an independent, non-profit open-source software initiative rooted in Indian precision and modern engineering. We build calm, offline-first, ad-free tools that honor your privacy, language, and digital sovereignty.',
      ctaLaunchSarvam: 'Launch Shri Sarvam Super-App',
      ctaExploreOrg: 'Explore GitHub Organization',
      trust1Val: '8 Initiatives',
      trust1Lbl: 'Open-Source Repositories',
      trust2Val: '100% Offline-First',
      trust2Lbl: 'Installable PWAs',
      trust3Val: '0 Ads / 0 Trackers',
      trust3Lbl: 'Strict Privacy Standard',
      trust4Val: 'हिन्दी | EN | संस्कृतम्',
      trust4Lbl: 'Native Trilingual UI',

      ecoEyebrow: 'Flagship Suite',
      ecoTitle: 'The Shri Ecosystem Directory',
      ecoSubtitle: 'Eight focused, open-source initiatives designed to work cleanly offline across Smartphone, Tablet, Chromebook, Googlebook, Laptop, Desktop & Cloud.',
      filterAll: 'All',
      filterSuper: 'Super-App',
      filterDaily: 'Daily & Education',
      filterProd: 'Productivity & Finance',
      filterHealth: 'Health',
      filterSystems: 'Systems & Browser',
      searchPlaceholder: 'Search projects, features, or repo slug...',
      launchLiveApp: 'Launch Live App',
      sourceCodeBtn: 'Source Code',
      noMatches: 'No Shri initiatives match your current filter.',

      charterEyebrow: 'Engineering & Privacy Charter',
      charterTitle: 'Built for Trust, Longevity & Accessibility',
      charterSubtitle: 'Every repository in the organization follows four non-negotiable engineering standards.',
      p1Title: 'Local-First Storage & Backups',
      p1Desc: 'Personal notes, records, and media stay inside on-device IndexedDB storage with 1-tap portable JSON backup and restore.',
      p2Title: 'Zero Ads & Zero Telemetry',
      p2Desc: 'No advertising networks, no behavioral analytics, no hidden tracking pixels, and zero mandatory login walls on first open.',
      p3Title: 'Trilingual Devanagari Clarity',
      p3Desc: 'Carefully rendered with Noto Serif & Noto Sans Devanagari without matra clipping—including high-contrast Grayscale reading mode.',
      p4Title: 'Publicly Auditable Open Source',
      p4Desc: 'Transparent client-side architecture under GNU AGPLv3 that anyone can inspect, audit, self-host, or improve.',

      govEyebrow: 'Governance & Legal Framework',
      govTitle: 'Licensing, Dual-Licensing & Trademarks',
      govSubtitle: 'Clear, durable open-source licensing that protects both user freedom and the integrity of our brand.',
      gov1Title: 'GNU AGPLv3 Open-Source License',
      gov1Desc: 'All repositories are licensed under GNU Affero General Public License v3.0 (or later). Any modified network deployment must provide complete Corresponding Source under GNU AGPLv3.',
      gov1Link: 'Read Official GNU AGPLv3 Text',
      gov2Title: 'Commercial Dual-Licensing',
      gov2Desc: 'Organizations seeking to embed or distribute our source code in closed-source, proprietary, or commercial products without AGPLv3 copyleft obligations may request a written commercial license.',
      gov2Link: 'View NOTICE.md Details',
      gov3Title: 'Section 7(e) Trademark Reservation',
      gov3Desc: 'Pursuant to AGPLv3 Section 7(e), trademark rights for "Shriradhakrishnasharnam Informatics", all "Shri" product names, and the Devanagari "श्री" emblem remain exclusively reserved.',
      gov3Link: 'Review Trademark Notice',
      linkCla: 'Contributor License Agreement (CLA.md)',
      linkOrg: 'Organization Profile',
      linkDisc: 'Community Discussions',
      linkFounder: 'Founder Profile',

      supportEyebrow: 'Voluntary Support (Dakshina)',
      supportTitle: 'Sustain Open Knowledge & Privacy-First Tools',
      supportDesc: 'All Shri applications remain free of ads and paywalls. Voluntary Dakshina directly supports open Spiritual Knowledge System research, privacy-respecting digital utilities, and non-profit community software initiatives. Zero third-party tracking scripts are loaded on this portal.',
      btnSponsors: 'GitHub Sponsors',
      btnCoffee: 'Buy Me a Coffee',
      btnPaypal: 'PayPal',
      btnDiscuss: 'GitHub Discussions',

      footerAttrEn: 'A Shriradhakrishnasharnam Informatics Initiative',
      footerAttrHi: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम',
      footerAttrSa: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः',
      footerSource: 'Source Code (GNU AGPLv3)',
      footerNotice: 'NOTICE.md',
      footerLicense: 'LICENSE (AGPLv3)',
      footerCla: 'CLA.md',
      footerCopy: '© 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics. All rights reserved.',
      installBtn: 'Install Portal App'
    },

    hi: {
      orgName: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स',
      orgNameShort: 'श्रीराधाकृष्णशरणम्',
      orgTag: 'मुक्त-स्रोत डिजिटल उपक्रम',
      navEcosystem: 'इकोसिस्टम',
      navArchitecture: 'स्थापत्य एवं गोपनीयता',
      navGovernance: 'शासन एवं लाइसेंस',
      navSupport: 'सहयोग (दक्षिणा)',
      themeTitle: 'थीम बदलें (प्रकाश / रात्रि / ग्रेस्केल)',
      menuTitle: 'नेविगेशन मेनू खोलें/बंद करें',
      greeting: 'जय श्री राधाकृष्ण',
      motto: 'शुद्धं, सुलभं, सर्वोपयोगि',
      heroTitle: 'दैनिक जीवन हेतु शुद्ध, सुलभ एवं मुक्त-स्रोत सॉफ़्टवेयर',
      heroMission: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स भारतीय शुद्धता और आधुनिक अभियांत्रिकी पर आधारित एक स्वतंत्र, गैर-लाभकारी मुक्त-स्रोत सॉफ़्टवेयर उपक्रम है। हम शांत, ऑफ़लाइन-प्रथम और विज्ञापन-रहित उपकरण बनाते हैं जो आपकी गोपनीयता, भाषा और डिजिटल स्वायत्तता का सम्मान करते हैं।',
      ctaLaunchSarvam: 'श्री सर्वम् सुपर-ऐप खोलें',
      ctaExploreOrg: 'GitHub संगठन देखें',
      trust1Val: '8 उपक्रम',
      trust1Lbl: 'मुक्त-स्रोत रिपॉज़िटरी',
      trust2Val: '100% ऑफ़लाइन-प्रथम',
      trust2Lbl: 'इंस्टॉल योग्य PWA',
      trust3Val: '0 विज्ञापन / 0 ट्रैकर',
      trust3Lbl: 'कठोर गोपनीयता मानक',
      trust4Val: 'हिन्दी | EN | संस्कृतम्',
      trust4Lbl: 'मूल त्रिभाषी UI',

      ecoEyebrow: 'प्रमुख श्रृंखला',
      ecoTitle: 'श्री इकोसिस्टम निर्देशिका',
      ecoSubtitle: 'आठ केंद्रित, मुक्त-स्रोत अनुप्रयोग जो स्मार्टफोन, टैबलेट, क्रोमबुक, गूगलबुक, लैपटॉप, डेस्कटॉप एवं क्लाउड पर ऑफ़लाइन सहजता से चलते हैं।',
      filterAll: 'सभी',
      filterSuper: 'सुपर-ऐप',
      filterDaily: 'दैनिक एवं शिक्षा',
      filterProd: 'उत्पादकता एवं वित्त',
      filterHealth: 'स्वास्थ्य',
      filterSystems: 'सिस्टम एवं ब्राउज़र',
      searchPlaceholder: 'परियोजना, विशेषता या रिपॉज़िटरी खोजें...',
      launchLiveApp: 'लाइव ऐप खोलें',
      sourceCodeBtn: 'स्रोत कोड',
      noMatches: 'इस खोज या फ़िल्टर से कोई श्री उपक्रम नहीं मिला।',

      charterEyebrow: 'अभियांत्रिकी एवं गोपनीयता संकल्प',
      charterTitle: 'विश्वास, स्थायित्व और सुलभता के लिए निर्मित',
      charterSubtitle: 'हमारे संगठन की प्रत्येक रिपॉज़िटरी इन चार अटल मानकों का पालन करती है।',
      p1Title: 'स्थानीय-प्रथम संग्रहण व बैकअप',
      p1Desc: 'व्यक्तिगत टिप्पणियाँ, अभिलेख और मीडिया आपके डिवाइस के IndexedDB में सुरक्षित रहते हैं, 1-टैप JSON बैकअप व पुनर्स्थापना सहित।',
      p2Title: 'शून्य विज्ञापन व शून्य टेलीमेट्री',
      p2Desc: 'कोई विज्ञापन नेटवर्क नहीं, कोई ट्रैकिंग पिक्सेल नहीं, और प्रथम प्रवेश पर कोई अनिवार्य लॉगिन दीवार नहीं।',
      p3Title: 'त्रिभाषी देवनागरी स्पष्टता',
      p3Desc: 'बिना मात्रा कटने के Noto Serif और Noto Sans Devanagari का सुंदर प्रस्तुतीकरण—ग्रेस्केल उच्च-कॉन्ट्रास्ट पठन मोड सहित।',
      p4Title: 'सार्वजनिक रूप से परीक्षणीय मुक्त स्रोत',
      p4Desc: 'GNU AGPLv3 के अंतर्गत पारदर्शी क्लाइंट-साइड संरचना जिसे कोई भी देख, परख, स्व-होस्ट या सुधार सकता है।',

      govEyebrow: 'शासन एवं विधिक ढाँचा',
      govTitle: 'लाइसेंसिंग, द्वैत-लाइसेंस एवं ट्रेडमार्क',
      govSubtitle: 'स्पष्ट व सुदृढ़ मुक्त-स्रोत लाइसेंसिंग जो उपयोगकर्ता की स्वतंत्रता और हमारे ब्रांड की गरिमा दोनों की रक्षा करती है।',
      gov1Title: 'GNU AGPLv3 मुक्त-स्रोत लाइसेंस',
      gov1Desc: 'सभी रिपॉज़िटरी GNU Affero General Public License v3.0 (या उत्तरवर्ती) के अंतर्गत लाइसेंस प्राप्त हैं। किसी भी संशोधित नेटवर्क तैनाती के लिए पूर्ण स्रोत कोड उपलब्ध कराना अनिवार्य है।',
      gov1Link: 'आधिकारिक GNU AGPLv3 पाठ पढ़ें',
      gov2Title: 'वाणिज्यिक द्वैत-लाइसेंसिंग',
      gov2Desc: 'जो संगठन AGPLv3 कॉपीलेफ्ट बाध्यताओं के बिना क्लोज़्ड-सोर्स या वाणिज्यिक उत्पादों में कोड का उपयोग करना चाहते हैं, वे लिखित वाणिज्यिक लाइसेंस प्राप्त कर सकते हैं।',
      gov2Link: 'NOTICE.md विवरण देखें',
      gov3Title: 'धारा 7(e) ट्रेडमार्क आरक्षण',
      gov3Desc: 'AGPLv3 धारा 7(e) के अंतर्गत “श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स”, सभी “श्री” उत्पाद नामों और देवनागरी “श्री” प्रतीक चिह्न के ट्रेडमार्क अधिकार पूर्णतः सुरक्षित हैं।',
      gov3Link: 'ट्रेडमार्क सूचना पढ़ें',
      linkCla: 'योगदानकर्ता लाइसेंस समझौता (CLA.md)',
      linkOrg: 'संगठन प्रोफ़ाइल',
      linkDisc: 'समुदाय संवाद',
      linkFounder: 'संस्थापक प्रोफ़ाइल',

      supportEyebrow: 'स्वैच्छिक सहयोग (दक्षिणा)',
      supportTitle: 'मुक्त ज्ञान एवं गोपनीयता-केंद्रित उपकरणों को प्रोत्साहन दें',
      supportDesc: 'सभी श्री अनुप्रयोग विज्ञापनों और शुल्क-दीवारों से मुक्त हैं। स्वैच्छिक दक्षिणा आध्यात्मिक ज्ञान प्रणाली अनुसंधान, गोपनीयता-सम्मानित डिजिटल उपकरणों और गैर-लाभकारी सामुदायिक उपक्रमों में सहयोग करती है। इस पोर्टल पर कोई तृतीय-पक्ष ट्रैकिंग स्क्रिप्ट नहीं है।',
      btnSponsors: 'GitHub Sponsors',
      btnCoffee: 'Buy Me a Coffee',
      btnPaypal: 'PayPal',
      btnDiscuss: 'GitHub संवाद',

      footerAttrEn: 'A Shriradhakrishnasharnam Informatics Initiative',
      footerAttrHi: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम',
      footerAttrSa: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः',
      footerSource: 'स्रोत कोड (GNU AGPLv3)',
      footerNotice: 'NOTICE.md',
      footerLicense: 'LICENSE (AGPLv3)',
      footerCla: 'CLA.md',
      footerCopy: '© 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics. सर्वाधिकार सुरक्षित।',
      installBtn: 'पोर्टल ऐप इंस्टॉल करें'
    },

    sa: {
      orgName: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स',
      orgNameShort: 'श्रीराधाकृष्णशरणम्',
      orgTag: 'मुक्तस्रोत-डिजिटल-उपक्रमः',
      navEcosystem: 'परिस्थितितन्त्रम्',
      navArchitecture: 'संरचना गोपनीयता च',
      navGovernance: 'शासनं तथा अनुज्ञापत्रम्',
      navSupport: 'सहयोगः (दक्षिणा)',
      themeTitle: 'वर्ण-विधिं परिवर्तयतु (प्रकाशः / रात्रिः / धूसरः)',
      menuTitle: 'दिग्दर्शन-सूचीं उद्घाटयतु/पिदधातु',
      greeting: 'जय श्रीराधाकृष्णौ',
      motto: 'शुद्धं, सुलभं, सर्वोपयोगि',
      heroTitle: 'दैनन्दिन-जीवनाय शुद्धं, सुलभं, मुक्तस्रोत-तन्त्रांशम्',
      heroMission: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स भारतीय-परिशुद्धतायाम् आधुनिक-अभियान्त्रिक्याञ्च आधारितः स्वतन्त्रः, लाभनिरपेक्षः मुक्तस्रोत-उपक्रमः अस्ति। वयं शान्तानि, ऑफ़लाइन-प्रथमानि, विज्ञापन-रहितानि उपकरणानि निर्मायामः यानि भवतः गोपनीयतां, भाषां, डिजिटल-स्वायत्तताञ्च सम्मानयन्ति।',
      ctaLaunchSarvam: 'श्री सर्वम् महा-अनुप्रयोगं उद्घाटयतु',
      ctaExploreOrg: 'GitHub संघटनं पश्यतु',
      trust1Val: 'अष्ट उपक्रमाः',
      trust1Lbl: 'मुक्तस्रोत-कोशाः',
      trust2Val: 'शतं ऑफ़लाइन-प्रथमाः',
      trust2Lbl: 'स्थापनीयाः PWA',
      trust3Val: 'शून्य-विज्ञापनानि',
      trust3Lbl: 'दृढ-गोपनीयता-मानकम्',
      trust4Val: 'हिन्दी | EN | संस्कृतम्',
      trust4Lbl: 'मूल-त्रिभाषी-अन्तरफलकम्',

      ecoEyebrow: 'प्रमुख-शृङ्खला',
      ecoTitle: 'श्री परिस्थितितन्त्र-निर्देशिका',
      ecoSubtitle: 'अष्ट केन्द्रितानि मुक्तस्रोत-उपकरणानि यानि स्मार्टफ़ोन्, टैब्लेट्, क्रोम्बुक्, गूगलबुक्, लैपटॉप्, डेस्कटॉप् तथा क्लाउड्-माध्यमेषु ऑफ़लाइन प्रवर्तन्ते।',
      filterAll: 'सर्वाणि',
      filterSuper: 'महा-अनुप्रयोगः',
      filterDaily: 'दैनन्दिनं शिक्षा च',
      filterProd: 'उत्पादकता वित्तञ्च',
      filterHealth: 'स्वास्थ्यम्',
      filterSystems: 'तन्त्रं गवेषकश्च',
      searchPlaceholder: 'प्रकल्पं, विशेषतां, कोशनाम वा अन्विष्यतु...',
      launchLiveApp: 'जीवन्त-अनुप्रयोगः',
      sourceCodeBtn: 'मूलकूटः',
      noMatches: 'अनेन अन्वेषणेन न कोऽपि श्री-उपक्रमः प्राप्तः।',

      charterEyebrow: 'अभियान्त्रिकी गोपनीयता-प्रतिज्ञा च',
      charterTitle: 'विश्वासाय, स्थायित्वाय, सुलभतायै च निर्मितम्',
      charterSubtitle: 'अस्माकं संघटनस्य प्रत्येकः कोशः एतानि चत्वारि अटलानि मानकानि अनुसरति।',
      p1Title: 'स्थानीय-प्रथम-सङ्ग्रहणम्',
      p1Desc: 'व्यक्तिगत-अभिलेखाः माध्यमानि च यन्त्रस्य IndexedDB मध्ये सुरक्षिततया तिष्ठन्ति, एक-स्पर्श-JSON-सङ्ग्रह-सहितानि।',
      p2Title: 'शून्य-विज्ञापनानि शून्य-अनुसन्धानञ्च',
      p2Desc: 'न विज्ञापन-जालम्, न व्यवहार-विश्लेषणम्, न च प्रथम-प्रवेशे कापि अनिवार्य-प्रवेश-भित्तिः।',
      p3Title: 'त्रिभाषी देवनागरी-स्पष्टता',
      p3Desc: 'मात्रा-छेदनं विना Noto Serif तथा Noto Sans Devanagari मुद्रणम्—धूसर-उच्चविभेद-पठन-विधि-सहितम्।',
      p4Title: 'परीक्षणीयं मुक्त-स्रोतम्',
      p4Desc: 'GNU AGPLv3 अन्तर्गतं पारदर्शी संरचना यां कश्चिदपि परीक्षितुं, स्व-स्थापयितुं, वर्धयितुं वा शक्नोति।',

      govEyebrow: 'शासनं तथा विधिक-संरचना',
      govTitle: 'अनुज्ञापत्रं, द्वैत-अनुज्ञा, व्यापारचिह्नानि च',
      govSubtitle: 'स्पष्टं दृढञ्च मुक्तस्रोत-अनुज्ञापत्रं यत् उपयोगकर्तृ-स्वातन्त्र्यं स्वकीय-चिह्न-गरिमाणञ्च रक्षति।',
      gov1Title: 'GNU AGPLv3 मुक्तस्रोत-अनुज्ञापत्रम्',
      gov1Desc: 'सर्वे कोशाः GNU Affero General Public License v3.0 (अथवा उत्तरवर्तिनी) अन्तर्गतं सन्ति। संशोधित-जाल-स्थापनस्य कृते पूर्ण-मूलकूट-प्रदानं अनिवार्यम्।',
      gov1Link: 'आधिकारिक-GNU-AGPLv3-पाठः',
      gov2Title: 'वाणिज्यिक-द्वैत-अनुज्ञापत्रम्',
      gov2Desc: 'AGPLv3 नियमं विना संवृत-वाणिज्यिक-उपयोगाय संस्थाः लिखित-वाणिज्यिक-अनुज्ञापत्रं प्राप्तुं शक्नुवन्ति।',
      gov2Link: 'NOTICE.md विवरणं पश्यतु',
      gov3Title: 'धारा 7(e) व्यापारचिह्न-आरक्षणम्',
      gov3Desc: 'AGPLv3 धारा 7(e) अनुसारं “श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स”, सर्वाणि “श्री” नामानि, देवनागरी “श्री” चिह्नञ्च पूर्णतया आरक्षितानि।',
      gov3Link: 'व्यापारचिह्न-सूचनां पठतु',
      linkCla: 'योगदानकर्तृ-अनुज्ञा-सन्धिः (CLA.md)',
      linkOrg: 'संघटन-परिचयः',
      linkDisc: 'समुदाय-संवादः',
      linkFounder: 'संस्थापक-परिचयः',

      supportEyebrow: 'स्वैच्छिक-सहयोगः (दक्षिणा)',
      supportTitle: 'मुक्त-ज्ञानं गोपनीयता-उपकरणानि च पोषयतु',
      supportDesc: 'सर्वाणि श्री-उपकरणानि विज्ञापनेभ्यः शुल्क-भित्तिभ्यश्च मुक्तानि सन्ति। स्वैच्छिक-दक्षिणा आध्यात्मिक-ज्ञान-प्रणाली-अनुसन्धानाय, गोपनीयता-रक्षक-उपकरणेभ्यः, लाभनिरपेक्ष-समुदाय-उपक्रमेभ्यश्च प्रयुज्यते। अस्मिन् द्वारे न कापि बाह्य-अनुसन्धान-संहिता अस्ति।',
      btnSponsors: 'GitHub Sponsors',
      btnCoffee: 'Buy Me a Coffee',
      btnPaypal: 'PayPal',
      btnDiscuss: 'GitHub संवादः',

      footerAttrEn: 'A Shriradhakrishnasharnam Informatics Initiative',
      footerAttrHi: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स का एक उपक्रम',
      footerAttrSa: 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स इत्यस्य उपक्रमः',
      footerSource: 'मूलकूटः (GNU AGPLv3)',
      footerNotice: 'NOTICE.md',
      footerLicense: 'LICENSE (AGPLv3)',
      footerCla: 'CLA.md',
      footerCopy: '© 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics. सर्वाणि अधिकाराणि सुरक्षितानि।',
      installBtn: 'द्वार-अनुप्रयोगं स्थापयतु'
    }
  };

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (SUPPORTED.includes(saved)) return saved;
    } catch (_) {}
    return 'en';
  })();

  function getLang() { return currentLang; }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    currentLang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    document.documentElement.lang = lang;
    document.title = lang === 'en'
      ? 'Shriradhakrishnasharnam Informatics — Official Portal'
      : 'श्रीराधाकृष्णशरणम् इन्फॉर्मेटिक्स — आधिकारिक पोर्टल';
  }

  function t(key) {
    return (DICT[currentLang] && DICT[currentLang][key]) || DICT.en[key] || key;
  }

  function pick(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[currentLang] || obj.en || obj.hi || obj.sa || '';
  }

  function applyDom() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = t(el.dataset.i18nTitle);
      el.title = val;
      el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  setLang(currentLang);

  return { PROJECTS, getLang, setLang, t, pick, applyDom };
})();
