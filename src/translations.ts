export interface Translation {
  navLogo: string;
  navLogoSpan: string;
  navLinks: {
    benefits: string;
    services: string;
    results: string;
    whyUs: string;
    contact: string;
  };
  navCta: string;
  hero: {
    badge: string;
    titleFirst: string;
    titleEm: string;
    titleLast: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statWater: string;
    statYield: string;
    statActive: string;
    statLocation: string;
  };
  dashboard: {
    title: string;
    active: string;
    tomato: string;
    okra: string;
    maize: string;
    valveOn: string;
    valveOff: string;
    currentMoisture: string;
    temp: string;
    humidity: string;
    solarPower: string;
    modeAuto: string;
    viewOutcome: string;
  };
  benefits: {
    label: string;
    title: string;
    subheadline: string;
    items: {
      water: {
        title: string;
        desc: string;
      };
      yield: {
        title: string;
        desc: string;
      };
      labor: {
        title: string;
        desc: string;
      };
      health: {
        title: string;
        desc: string;
      };
      automation: {
        title: string;
        desc: string;
      };
      monitoring: {
        title: string;
        desc: string;
      };
      scheduling: {
        title: string;
        desc: string;
      };
    };
  };
  services: {
    label: string;
    title: string;
    subheadline: string;
    items: {
      installation: {
        title: string;
        desc: string;
      };
      consultation: {
        title: string;
        desc: string;
      };
      maintenance: {
        title: string;
        desc: string;
      };
      tech: {
        title: string;
        desc: string;
      };
      automation: {
        title: string;
        desc: string;
      };
      turnkey: {
        title: string;
        desc: string;
      };
    };
  };
  results: {
    label: string;
    title: string;
    subheadline: string;
    interactiveLabel: string;
    calcTitle: string;
    calcAcreLabel: string;
    calcCropLabel: string;
    calcTomato: string;
    calcOkra: string;
    calcMaize: string;
    calcResultsTitle: string;
    estWaterSaved: string;
    estYieldIncrease: string;
    estLaborReduction: string;
    revenueBoost: string;
    items: {
      health: {
        title: string;
        desc: string;
      };
      productivity: {
        title: string;
        desc: string;
      };
      usage: {
        title: string;
        desc: string;
      };
      management: {
        title: string;
        desc: string;
      };
    };
  };
  whyUs: {
    label: string;
    title: string;
    subheadline: string;
    items: {
      installation: {
        title: string;
        desc: string;
      };
      solutions: {
        title: string;
        desc: string;
      };
      support: {
        title: string;
        desc: string;
      };
      reliability: {
        title: string;
        desc: string;
      };
      expertise: {
        title: string;
        desc: string;
      };
    };
  };
  cta: {
    headline: string;
    subheadline: string;
    contactBtn: string;
    quoteBtn: string;
    bookBtn: string;
  };
  contact: {
    label: string;
    title: string;
    subheadline: string;
    nameLabel: string;
    orgLabel: string;
    locationLabel: string;
    emailLabel: string;
    territoryLabel: string;
    formTitle: string;
    fieldName: string;
    fieldEmail: string;
    fieldPhone: string;
    fieldServiceType: string;
    srvInstallation: string;
    srvQuotation: string;
    srvAssessment: string;
    srvCustomized: string;
    fieldFarmSize: string;
    fieldCropType: string;
    fieldMessage: string;
    btnSubmit: string;
    successAlert: string;
  };
  footer: {
    subtext: string;
    navHead: string;
    cropsHead: string;
    rights: string;
  };
}

export const translations: Record<"en" | "sw", Translation> = {
  en: {
    navLogo: "BHT",
    navLogoSpan: "AgroSmart",
    navLinks: {
      benefits: "Benefits",
      services: "Services",
      results: "Proven Results",
      whyUs: "Why Choose Us",
      contact: "Contact"
    },
    navCta: "Request Installation",
    hero: {
      badge: "🌱 BHT AgroSmart — Commercial Agritech Solutions",
      titleFirst: "Smart Irrigation",
      titleEm: "Solutions for",
      titleLast: "Modern Farming",
      subheadline: "BHT AgroSmart helps farmers increase yields, save water, and improve crop health through intelligent irrigation technology.",
      ctaPrimary: "Request Installation",
      ctaSecondary: "Get Free Consultation",
      statWater: "Water Saved",
      statYield: "Yield Increase",
      statActive: "Active Systems",
      statLocation: "Tarime Focus Location"
    },
    dashboard: {
      title: "Crop Water Status Dashboard",
      active: "COMMERCIAL CLIENT PORTAL ACTIVE",
      tomato: "Zone 1 — Premium Tomatoes",
      okra: "Zone 2 — Commercial Okra",
      maize: "Zone 3 — High-Yield Organic Maize",
      valveOn: "WATER FLOWING",
      valveOff: "OPTIMAL (IDLE)",
      currentMoisture: "Target Moisture level",
      temp: "Air Temp",
      humidity: "Moisture Index",
      solarPower: "Solar Backup",
      modeAuto: "SYSTEM STATUS: CONTROLLED BY SMART AGRO-SENSORS",
      viewOutcome: "Est. Daily Saving: 1,200 Litres"
    },
    benefits: {
      label: "Our Value Proposition",
      title: "Why Smart Irrigation is a Smart Business Choice",
      subheadline: "Stop wasting resources. Our commercial systems maximize productivity by delivering the precise amount of water exactly when your crops need it.",
      items: {
        water: {
          title: "Maximized Water Savings",
          desc: "Reduce water consumption by up to 60%. Protect critical groundwater supplies while decreasing utility overheads across large-scale farm zones."
        },
        yield: {
          title: "Increased Crop Quality & Yield",
          desc: "Consistent, sensor-driven hydration leads to robust root development, resulting in up to 35% higher market-ready crop yields."
        },
        labor: {
          title: "Drastically Reduced Labor Costs",
          desc: "Free up your workforce. Fully automated water distribution eliminates the need for manual hose movement and physical field inspection."
        },
        health: {
          title: "Optimized Crop Health",
          desc: "Avoid under-watering and over-watering. Stable soil saturation levels discourage rot, fungi, and dehydration stress."
        },
        automation: {
          title: "Automated Farm Management",
          desc: "Run schedule cycles remotely. Smart actuators coordinate fluid logistics continuously, responding to real-time climate conditions."
        },
        monitoring: {
          title: "24/7 Intelligent Monitoring",
          desc: "Keep a tab on subterranean unyevu (humidity) metrics. Constant diagnostics ensure instant flow intervention before crops stress."
        },
        scheduling: {
          title: "Reliable Irrigation Scheduling",
          desc: "Set and forget. Plan accurate watering protocols tailored to specific growth periods to achieve predictable production cycles."
        }
      }
    },
    services: {
      label: "Our Services",
      title: "Professional Turnkey Irrigation Solutions",
      subheadline: "From local field planning to massive commercial automation, we provide full agritech project engineering and persistent maintenance services.",
      items: {
        installation: {
          title: "Smart Irrigation Installation",
          desc: "Comprehensive physical deployment of advanced drip lines, high-grade micro-sprinklers, smart valve manifolds, and automated water controllers."
        },
        consultation: {
          title: "Farm Irrigation Consultation",
          desc: "Agrotechnical analysis of soil types, water resources, and terrain. Custom hydraulic engineering maps designed to minimize your operational cost."
        },
        maintenance: {
          title: "System Support & Maintenance",
          desc: "Scheduled physical inspections, valve testing, and routine filter cleaning to maintain top pressure performance and avoid scale blockages."
        },
        tech: {
          title: "Agricultural Technology Solutions",
          desc: "Custom electronic integration of high-grade, food-safe moisture, temp, and solar nodes that run on proprietary eco-friendly firmware."
        },
        automation: {
          title: "Commercial Farm Automation",
          desc: "High-yield zoning mechanics for dynamic water-fertilizer (fertigation) delivery, configured to function with minimal supervisor overhead."
        },
        turnkey: {
          title: "Turnkey Irrigation Projects",
          desc: "End-to-end service. We design, source, dig, install, program, and commission your farm's water network, handing you the keys once active."
        }
      }
    },
    results: {
      label: "Proven Results",
      title: "Real Agritech Performance in the Field",
      subheadline: "Commercial clients report spectacular improvements. Use our calculator below to see your potential cost savings and output upgrades.",
      interactiveLabel: "Interactive Yield & Savings Estimator",
      calcTitle: "Configure Your Farm Properties",
      calcAcreLabel: "Total Cultivated Area (Acres)",
      calcCropLabel: "Primary Target Crop",
      calcTomato: "Tomatoes (Drip Setup)",
      calcOkra: "Okra (Drip Setup)",
      calcMaize: "Maize (Sprinkler Setup)",
      calcResultsTitle: "Estimated Annual Impact Metrics",
      estWaterSaved: "Estimated Water Saved (Litres)",
      estYieldIncrease: "Increased Crop Output (Kg)",
      estLaborReduction: "Manual Labor Saved (Hours)",
      revenueBoost: "Est. Revenue Improvement ($ / TZS equivalent)",
      items: {
        health: {
          title: "Superior Crop Health",
          desc: "Continuous balanced mineral and fluid levels prevent common crop diseases, securing premium market rates for harvests."
        },
        productivity: {
          title: "Robust Commercial Productivity",
          desc: "Shorter growth intervals and multiple harvest cycles per year yield predictable profits and massive operational scaling."
        },
        usage: {
          title: "Highly Efficient Water Usage",
          desc: "Pinpoint accuracy feeds root systems direct, reducing evaporated loss and ensuring zero luxury runoff."
        },
        management: {
          title: "Relaxed Farm Management",
          desc: "Shift your focus to marketing and expansion. The core mechanical labor is consistently executed by BHT electronics."
        }
      }
    },
    whyUs: {
      label: "Why Choose Us",
      title: "Your Trusted Commercial Agritech Partner",
      subheadline: "We are local pioneers backed by modern agricultural expertise. We deliver reliable, heavy-duty systems that stand the test of time.",
      items: {
        installation: {
          title: "Professional Certified Installation",
          desc: "We utilize industrial-grade piping, UV-stable water supply lines, and field-tested enclosures designed to withstand harsh weather conditions."
        },
        solutions: {
          title: "Fully Customized Solutions",
          desc: "We never apply standard templates. We build custom multi-zone profiles designed to fit your unique soil properties, slope, and water pressure."
        },
        support: {
          title: "Persistent Technical Support",
          desc: "We stand firmly behind our systems. Receive swift on-demand troubleshoot service, training for farm operators, and lifetime technical guidance."
        },
        reliability: {
          title: "Uncompromising System Reliability",
          desc: "Built with high-duty materials, solid-state switches, and robust solar-power storage. BHT systems perform perfectly rain or shine."
        },
        expertise: {
          title: "Modern Agricultural Expertise",
          desc: "We combine micro-climatology, hydraulic physics, and agronomic thresholds to program systems optimized to your specific geography."
        }
      }
    },
    cta: {
      headline: "Ready to modernize your agricultural enterprise?",
      subheadline: "Let BHT AgroSmart design and install a smart irrigation solution tailored to your exact terrain, crop profiles, and budget specifications.",
      contactBtn: "Contact Our Advisors",
      quoteBtn: "Request a Custom Quote",
      bookBtn: "Book Farm Assessment"
    },
    contact: {
      label: "Take Action Today",
      title: "Schedule Your Professional Consultation",
      subheadline: "Take the first step toward high-efficiency agricultural operations. Our teams are ready to inspect your site, map custom zones, and deploy advanced water solutions.",
      nameLabel: "Founder & Director",
      orgLabel: "Company",
      locationLabel: "HQ Location",
      emailLabel: "Principal Email",
      territoryLabel: "Service Territory",
      formTitle: "Interactive Request Portal",
      fieldName: "Your Full Name / Company Name",
      fieldEmail: "Your Contact Email Address",
      fieldPhone: "Your Phone Number",
      fieldServiceType: "Primary Service Required",
      srvInstallation: "Request Smart System Installation",
      srvQuotation: "Request Detailed Price Quotation",
      srvAssessment: "Schedule Physical Farm Assessment",
      srvCustomized: "Inquire for Specialized Corporate Customization",
      fieldFarmSize: "Approximate Farm cultivable size (Acres)",
      fieldCropType: "Primary Crop Type",
      fieldMessage: "Briefly describe your soil, water supply, and requirements...",
      btnSubmit: "Submit Secure Request Document ✉️",
      successAlert: "Thank you for your high-level request! Director Bahati Hassan and the BHT AgroSmart team will compile your proposal and contact you within 24 hours."
    },
    footer: {
      subtext: "Providing premium automatic soil preservation and irrigation systems for visionary agriculturalists across Tanzania and greater East Africa.",
      navHead: "Solutions Navigation",
      cropsHead: "Zoning Experience",
      rights: "© BHT AgroSmart. All Rights Reserved. Proprietary Irrigation Technology."
    }
  },
  sw: {
    navLogo: "BHT",
    navLogoSpan: "AgroSmart",
    navLinks: {
      benefits: "Faida",
      services: "Huduma",
      results: "Matokeo Yetu",
      whyUs: "Chagua Nasi",
      contact: "Mawasiliano"
    },
    navCta: "Sakinisha Mfumo",
    hero: {
      badge: "🌱 BHT AgroSmart — Teknolojia thabiti ya Kilimo cha Kibiashara",
      titleFirst: "Mifumo ya",
      titleEm: "Umwagiliaji Akili",
      titleLast: "kwa Kilimo Bora",
      subheadline: "BHT AgroSmart inawasilisha teknolojia sahihi ya kilimo inayosaidia wakulima kuongeza vipato na mavuno, kuokoa vyanzo vya maji na kuimarisha afya ya mazao.",
      ctaPrimary: "Omba Usakinishaji",
      ctaSecondary: "Pata Ushauri Bureau",
      statWater: "Maji Yaliyookolewa",
      statYield: "Ongezeko la Mavuno",
      statActive: "Mifumo lliyopo Shambani",
      statLocation: "Kituo Chetu Kikuu, Tarime"
    },
    dashboard: {
      title: "Dashibodi ya Unyevu wa Udongo shambani",
      active: "PORTAL YETU YA KIBIASHARA IPALE",
      tomato: "Eneo la 1 — Nyanya za Kibiashara",
      okra: "Eneo la 2 — Bamia Imara",
      maize: "Eneo la 3 — Mahindi ya Mavuno Mengi",
      valveOn: "MAJI YANATIRIRIKA",
      valveOff: "YAMETOSHEKA (IMARA)",
      currentMoisture: "Unyevu Lengo wa Udongo",
      temp: "Joto la Hewa",
      humidity: "Unyevu wa hewa",
      solarPower: "Nishati ya Solar",
      modeAuto: "HALI: USIMAMIZI KIDIJITALI KUPITIA SENSORER ZA MAZAO",
      viewOutcome: "Akiba ya Maji kwa Siku: Lita 1,200"
    },
    benefits: {
      label: "Thamani ya Kipekee",
      title: "Kwanini Umwagiliaji Akili ni Chaguo Sahihi la Biashara",
      subheadline: "Okoa vyanzo vyako vya maji na fedha. Mfumo wetu husambaza kiwango thabiti cha maji kwa mmea husika kwa muda uliyopangwa kikamilifu.",
      items: {
        water: {
          title: "Uokoaji Mkubwa wa Maji",
          desc: "Punguza matumizi ya maji kwa hadi 60%. Linda vyanzo vya maji ya chini ya ardhi huku ukipunguza gharama za uendeshaji katika mashamba makubwa."
        },
        yield: {
          title: "Mavuno na Ubora wa Juu Zaidi",
          desc: "Maji yanayotolewa kulingana na mahitaji ya zao huimarisha mizizi na kuongeza kiasi cha mazao sokoni kwa hadi asilimia 35."
        },
        labor: {
          title: "Gharama Ndogo za Wafanyakazi",
          desc: "Wafanyakazi wako sasa watafanya majukumu mengine. Usambazaji wa maji wa kiotomatiki unaondoa uratibu wa mkono shambani."
        },
        health: {
          title: "Afya Bora ya Mazao Yako",
          desc: "Epuka umwagiliaji mwingi usiofaa au uhaba wa unyevu unaosababisha kunyauka na wadudu. Nyanya, bamia na mahindi yako yatastawi kikamilifu."
        },
        automation: {
          title: "Usimamizi Rahisi wa Shamba",
          desc: "Uratibu thabiti unafanyika wakati wowote. Vali zetu na dharura za hewa hudhibiti maji kulingana na data za mabadiliko ya nchi."
        },
        monitoring: {
          title: "Usimamizi wa Masaa 24 Shambani",
          desc: "Pata data sahihi za hali ya unyevu wa udongo na mazingira wakati wote ili kuzuia dharura kabla mazao hayajapata mfadhaiko."
        },
        scheduling: {
          title: "Ratiba Zenye Kuaminika",
          desc: "Panga umwagiliaji kila wakati. Ratibu mahususi jinsi unavyotaka mazao yakue ili kufikia malengo yako ya kibiashara."
        }
      }
    },
    services: {
      label: "Huduma Zetu",
      title: "Mifumo Kamili ya Kisasa ya Umwagiliaji",
      subheadline: "Kuanzia kupanga mashamba madogo hadi mifumo mikubwa ya kibiashara, tunatoa huduma zote za kiufundi, usanifu, na ukarabati.",
      items: {
        installation: {
          title: "Sakinishaji wa Mifumo ya Kisasa",
          desc: "Ufungaji kamili wa mabomba imara, micro-sprinklers bora, mifumo ya matone, vali za umeme, na kompyuta za kudhibiti maji."
        },
        consultation: {
          title: "Uandishi na Ushauri wa Kilimo",
          desc: "Uchunguzi sahihi wa udongo, vyanzo vya maji, na mwinuko wa shamba lako ili kutengeneza mifumo inayopunguza gharama ya ujenzi."
        },
        maintenance: {
          title: "Msaada na Ukarabati wa Mifumo",
          desc: "Uchunguzi wa mara kwa mara wa vali, kusafisha vichujio vya uchafu, na kuhakikisha shinikizo la maji liko salama wakati wote."
        },
        tech: {
          title: "Suluhisho za Kisasa za Kijasusi",
          desc: "Uunganishaji wa sensorer bora na nishati jadidifu ili seli zote shambani zitunze rasilimali kulingana na ratiba za kielektroniki."
        },
        automation: {
          title: "Kiotomati Mashambani",
          desc: "Uunganishaji wa pampu za mbolea (fertigation) na usambazaji wa virutubisho kiulaini bila kuhitaji usimamizi wa nguvu kazi kubwa."
        },
        turnkey: {
          title: "Miradi ya Turnkey (Mwanzo hadi Mwisho)",
          desc: "Sisi tutatengeneza, tutasimamia, tutachimba, na kukabidhi mtandao mzima wa maji ukiwa tayari umeanza kazi — tunakupa funguo uanze kuvuna."
        }
      }
    },
    results: {
      label: "Matokeo Yaliyothibitishwa",
      title: "Ushahidi Halisi Kutoka Shambani",
      subheadline: "Wakulima wanaotumia mfumo wetu wanaripoti mafanikio makubwa. Tumia kikokotoo chetu hapa chini kuona makadirio ya faida yako.",
      interactiveLabel: "Kikokotoo cha Mavuno na Akiba ya Maji",
      calcTitle: "Weka Taarifa za Shamba Lako",
      calcAcreLabel: "Ukubwa wa Shamba (Ekari)",
      calcCropLabel: "Aina Kuu ya Zao Lako",
      calcTomato: "Nyanya (Mfumo wa Matone)",
      calcOkra: "Bamia (Mfumo wa Matone)",
      calcMaize: "Mahindi (Mfumo wa Kunyunyizia)",
      calcResultsTitle: "Makadirio ya Athari kwa Mwaka",
      estWaterSaved: "Kiasi cha Maji Yanayookolewa (Lita)",
      estYieldIncrease: "Mavuno ya Ziada ya Mazao (Kilo)",
      estLaborReduction: "Masaa ya Kazi Yaliyookolewa",
      revenueBoost: "Makadirio ya Ongezeko la Kipato (TZS / Shilingi)",
      items: {
        health: {
          title: "Mimea Inayostawi Kikamilifu",
          desc: "Kiwango thabiti cha maji na mbolea shambani huzuia magonjwa ya mazao, hivyo kuvuna bidhaa ya kiwango chenye sifa kuu sokoni."
        },
        productivity: {
          title: "Uzalishaji Usiokatika",
          desc: "Vipindi vifupi vya ukuaji na mavuno thabiti mwaka mzima vinawahakikishia wakulima kipato kinachotabirika na kukua kibiashara."
        },
        usage: {
          title: "Matumizi Bora ya Maji",
          desc: "Umwagiliaji dhabiti moja kwa moja kwenye mizizi hupunguza uvukizaji hewani na kuzuia upotevu wa maji kupitia mtiririko usiofaa."
        },
        management: {
          title: "Uendeshaji Usio na Masumbuko",
          desc: "Elekeza nguvu zako kutafuta masoko na upanuzi wa shamba lako. Kazi zote ngumu zitaratibiwa na teknolojia ya BHT AgroSmart."
        }
      }
    },
    whyUs: {
      label: "Kwanini BHT AgroSmart",
      title: "Mshirika Wako wa Teknolojia Imara za Kilimo",
      subheadline: "Sisi ni wataalamu wa ndani wenye uzoefu wa kisasa wa kilimo cha umwagiliaji. Tunasakinisha mifumo dhabiti inayohakikisha usalama wa shamba lako.",
      items: {
        installation: {
          title: "Sakinishaji wa Kitaalamu na Salama",
          desc: "Tunatumia mabomba dhabiti ya viwandani, vifaa visivyoharibiwa na jua kali, na paneli bora kuzuia hitilafu shambani."
        },
        solutions: {
          title: "Mifumo lliyosanifiwa kwa Shamba Lako",
          desc: "Hatuigi mifano mingine. Pia, tunatengeneza kanda mbalimbali za mashamba kulingana na udongo wako na shinikizo la maji."
        },
        support: {
          title: "Msaada na Ushauri Endelevu",
          desc: "Hatuishii tu kukufungia mfumo. Tunakuelimisha wewe na wafanyakazi wako na kutoa huduma na ushauri wa maisha yote ya shamba."
        },
        reliability: {
          title: "Mifumo lliyo Imara Kabisa",
          desc: "Zana zetu zimeundwa kwa malighafi sugu za viwandani na vyanzo vya umeme wa jua ili mfumo ufanye kazi kiulaini iwe jua au mvua."
        },
        expertise: {
          title: "Utaalamu wa Juu wa Kisasa",
          desc: "Tunaunganisha sayansi ya hali ya hewa ya maeneo yako na mifumo ya maji ili kuhakikisha mazao yako yanapata kiwango dhabiti."
        }
      }
    },
    cta: {
      headline: "Uko tayari kubadilisha kilimo chako kiwe cha kisasa?",
      subheadline: "Ruhusu BHT AgroSmart ikusanifu na kukusakinishia mfumo thabiti wa umwagiliaji unaoendana kikamilifu na rasilimali, mazao na ukubwa wa shamba lako.",
      contactBtn: "Zungumza na Washauri",
      quoteBtn: "Omba Makadirio ya Bei",
      bookBtn: "Panga Siku ya Kupima Shamba"
    },
    contact: {
      label: "Chukua Hatua Leo",
      title: "Ratibu Ushauri Wetu Utakaobadilisha Shamba Lako",
      subheadline: "Chukua hatua ya kwanza kuelekea kilimo chenye tija ya juu zaidi. Timu zetu zipo tayari kupima shamba lako, kupanga kanda sahihi na kuanza usakinishaji.",
      nameLabel: "Mwanzilishi na Mkurugenzi",
      orgLabel: "Kampuni",
      locationLabel: "Ofisi Yetu Kuu",
      emailLabel: "Barua Pepe Yetu",
      territoryLabel: "Maeneo Tunayohudumia",
      formTitle: "Kiungo Chetu cha Maombi shambani",
      fieldName: "Jina Lako Kamili / Jina la Shirika",
      fieldEmail: "Barua Pepe yako ya Mawasiliano",
      fieldPhone: "Nambari yako ya Simu",
      fieldServiceType: "Aina Kuu ya Huduma Unayohitaji",
      srvInstallation: "Sakinisha Mfumo Mpya wa Kibiashara",
      srvQuotation: "Pata Makadirio ya Gharama ya Mfumo",
      srvAssessment: "Ratibu Siku ya Uchunguzi wa Shamba",
      srvCustomized: "Omba Huduma Maalum kwa Makampuni ya Kilimo",
      fieldFarmSize: "Ukubwa wa Shamba Lako (kwa Ekari)",
      fieldCropType: "Aina Kuu ya Mazao Unayolima",
      fieldMessage: "Fafanua kidogo kuhusu udongo, chanzo chako cha maji na mahitaji yako...",
      btnSubmit: "Tuma Maombi Hapa Salama ✉️",
      successAlert: "Asante sana kwa maombi yako ya tija ya juu! Mkurugenzi Bahati Hassan na wataalamu wa BHT AgroSmart watafanyia kazi ombi hili na kukutumia ujumbe ndani ya masaa 24."
    },
    footer: {
      subtext: "Tunatoa huduma bora za kijasusi za ulinzi wa udongo na mifumo ya kuzuia uharibifu wa vyanzo vya maji kwa wakulima wa Tanzania na Mashariki mwa Afrika.",
      navHead: "Anza Usanifu",
      cropsHead: "Uzoefu wa Kushughulikia Mazao",
      rights: "© BHT AgroSmart. Haki zote zimehifadhiwa. Teknolojia Yetu Sahihi Imelindwa."
    }
  }
};
