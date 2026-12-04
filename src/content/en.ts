/**
 * English content.
 *
 * Per §9 of the design brief, the English site is new content rather than a
 * mirror of an existing page. The copy below is a faithful translation of the
 * French, written to be read by international shippers and freight forwarders.
 *
 * [TO VALIDATE] Civotech should review this wording — in particular the
 * baseline, the sector names and the job titles.
 */

import type { Dictionary } from './fr';

export const en: Dictionary = {
  meta: {
    home: {
      title: 'Civotech Group — Road freight and logistics in Abidjan',
      description:
        "Road freight carrier in Côte d'Ivoire since 2018: bitumen, containers, construction equipment, ore and fuels. More than a carrier — the partner you can rely on.",
    },
    societe: {
      title: 'Company — Civotech Group',
      description:
        'An Ivorian road freight company since 2018, deliberately human-sized, serving construction sites, ports, mines and industry.',
    },
    services: {
      title: 'Services and sectors — Civotech Group',
      description:
        'Bitumen, construction equipment, containers, mining inputs, industrial goods and fuels: the right fleet for every load.',
    },
    projets: {
      title: 'Projects and references — Civotech Group',
      description:
        "Ports, roads, mines and industry: a look at the operations we run for major clients in Côte d'Ivoire.",
    },
    talents: {
      title: 'Careers — Civotech Group',
      description:
        'HGV drivers, operations officers, QHSE and mechanics: join a human-sized freight company based in Abidjan.',
    },
    actualite: {
      title: 'News — Civotech Group',
      description: 'Our projects, our fleet and our teams. First articles coming soon.',
    },
    contact: {
      title: 'Contact — Civotech Group',
      description:
        'Enquiries, freight quotes, urgent loads: reach Civotech Group in Abidjan. We reply within one business day.',
    },
    mentions: {
      title: 'Legal notice — Civotech Group',
      description: 'Legal information for civotechgroup.com.',
    },
    confidentialite: {
      title: 'Privacy policy — Civotech Group',
      description: 'How personal data collected on this site is handled.',
    },
  },

  nav: {
    home: 'Home',
    societe: 'Company',
    services: 'Services',
    servicesLong: 'Services & sectors',
    projets: 'Projects',
    projetsLong: 'Projects & references',
    talents: 'Careers',
    actualite: 'News',
    contact: 'Contact',
    cta: 'Enquire now',
    mainNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    langGroup: 'Language',
    switchTo: 'Version française',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    backToTop: 'Back to top',
    homeLogoLabel: 'Civotech Group, home',
  },

  footer: {
    tagline: 'More than a carrier — the partner you can rely on.',
    navTitle: 'NAVIGATION',
    addressesTitle: 'ADDRESSES',
    contactTitle: 'CONTACT',
    footerNav: 'Footer',
    hq: 'Head office',
    sales: 'Sales office',
    brochure: '2026 brochure (PDF)',
    brochureUnavailable: '2026 brochure — coming soon',
    rights: '© {year} Civotech Group. All rights reserved.',
    mentions: 'Legal notice',
    confidentialite: 'Privacy policy',
    facebook: 'Facebook',
  },

  stats: {
    tonnage: 'of goods carried per year',
    operations: 'operations completed per year',
    kilometres: 'kilometres driven per year',
    quality: 'commitment to quality',
  },

  home: {
    hero: {
      region: 'Civotech Group at a glance, in three views',
      vueLabel: 'View {current} of {total}',
      pause: 'Pause the slideshow',
      reprendre: 'Resume the slideshow',
      badge: 'Road transport · Abidjan & the wider region',
      ctaPrimary: 'Discover our Group',
      ctaVideo: 'Watch the video',
      videoTitre: 'Civotech Group introduction video',
      videoFermer: 'Close the video',
      videoAttente: 'The introduction video is coming shortly.',
      indiceDefilement: 'Scroll to explore',
      indicePoints: 'Tap the highlighted points on the image',
      suivant: 'Next',
      slides: [
        {
          photo: 'chauffeur',
          ratio: 2.004,
          onglet: 'Container transport',
          titreA: 'More than a carrier —',
          titreB: 'the partner you can rely on.',
          lead: "From the Port of Abidjan to the most remote site: bitumen, containers, construction equipment, ore and fuels, across Côte d'Ivoire and the wider region.",
          alt: 'Civotech driver in a high-visibility vest beside his side-loader container truck, on an Ivorian roadside.',
          chiffre: { n: '+5 k', l: 'operations a year' },
          points: [
            {
              x: 15,
              y: 42,
              cle: 'Tractor unit',
              titre: 'A recent fleet',
              texte:
                'Equipment we maintain ourselves, so the lead times we quote are the ones we keep.',
            },
            {
              x: 50,
              y: 42,
              cle: 'Side loader',
              titre: 'Side-loader container trailer',
              texte: "20' and 40' containers, from the Port of Abidjan to anywhere in the country.",
            },
            {
              x: 19,
              y: 64,
              cle: 'Crew',
              titre: 'One dedicated contact',
              texte: 'Trained crews and a personal relationship on every job.',
            },
          ],
        },
        {
          photo: 'citerne',
          ratio: 1.503,
          onglet: 'Fuels',
          titreA: 'From the simple',
          titreB: 'to the hazardous.',
          lead: 'Materials, containers, ore, chemical and petroleum products: a modern, secure fleet and QHSE procedures on every run.',
          alt: 'White tanker in Civotech Hydrocarbures livery, on a dual carriageway near Abidjan.',
          chiffre: { n: '+200 k T', l: 'of goods carried a year' },
          points: [
            {
              x: 22,
              y: 37,
              cle: 'Tanker',
              titre: 'Fuels',
              texte: 'Petroleum products and gas, on a modern, secure fleet.',
            },
            {
              x: 51,
              y: 43,
              cle: 'Hazardous goods',
              titre: 'Regulation signage',
              texte:
                'Quality, health, safety and environment guide our procedures for hazardous goods.',
            },
          ],
        },
        {
          photo: 'flotte',
          ratio: 1.954,
          onglet: 'Our fleet',
          titreA: 'A fleet of our own,',
          titreB: 'ready to roll.',
          lead: 'Tractor units, side-loader container trailers, flatbeds and tankers: recent equipment we maintain ourselves, so the lead times we quote are the ones we keep.',
          alt: 'The Civotech fleet lined up at the roadside: side-loaders, tankers and flatbeds.',
          chiffre: { n: '+4.5 M', l: 'kilometres covered a year' },
          points: [
            {
              x: 30,
              y: 33,
              cle: 'Construction & containers',
              titre: 'Side-loader container trailer',
              texte: 'Loading and delivering containers on your sites.',
            },
            {
              x: 61,
              y: 37,
              cle: 'Tankers',
              titre: 'Bitumen & fuels',
              texte: 'Bitumen in tankers, petroleum products and gas.',
            },
            {
              x: 83,
              y: 35,
              cle: 'Containers',
              titre: "20' and 40'",
              texte: 'From Abidjan to anywhere in the country and to neighbouring states.',
            },
          ],
        },
      ],
    },
    statsLabel: 'Key figures',
    about: {
      eyebrow: 'WHO WE ARE',
      title: 'Road freight transport done properly.',
      lead: 'Civotech Group is a human-sized company and a specialist in road freight. A personal relationship, sound ethics and deadlines kept sit at the centre of every operation.',
      points: [
        {
          strong: 'Human-sized, high volumes.',
          text: 'One dedicated contact, and a fleet that keeps up with your sites.',
        },
        {
          strong: 'From the simple to the hazardous.',
          text: 'Materials, containers, ore, chemical and petroleum products.',
        },
        {
          strong: "Côte d'Ivoire and the sub-region.",
          text: 'The whole country, neighbouring states and West Africa.',
        },
      ],
      link: 'More about the company',
      photoAlt:
        'A white Civotech tractor unit at a logistics depot, with “Let’s make the journey together.” painted on the cab door.',
    },
    sectors: {
      eyebrow: 'OUR SECTORS',
      title: 'Five sectors, one standard of safety.',
      link: 'See all services',
    },
    services: {
      label: 'Our services',
      eyebrow: 'OUR SERVICES',
      titleStart: 'The right equipment for ',
      titleAccent: 'every load.',
      prev: 'Scroll left',
      next: 'Scroll right',
      counter: '{current} / {total}',
      devis: 'Request a quote',
      photoAmbiance:
        'The Civotech fleet lined up at the roadside: side-loaders, tankers and flatbeds.',
    },
    marquee: {
      label: 'Signature',
      a: "Let's make the journey together",
      b: '#MoreThanACarrier',
    },
    method: {
      eyebrow: 'OUR METHOD',
      title: 'Four commitments on every journey.',
      lead: 'Our method rests on four pillars, applied from loading to delivery.',
      pillars: [
        { title: 'More productivity', text: 'Optimised routes and active fleet management.' },
        { title: 'Costs under control', text: 'With no compromise on quality or safety.' },
        { title: 'Punctuality', text: 'Agreed deadlines met, strictly.' },
        { title: 'Quality of service', text: 'Excellence at every link in the chain.' },
      ],
    },
    references: {
      eyebrow: 'TRUSTED BY',
      title: 'The majors in construction, ports and mining.',
      lead: 'Construction, port logistics, mining and industry: they entrust us with their goods every day.',
      rubanLabel: 'Our clients’ logos',
    },
    testimonialsLabel: 'What our clients say',
    testimonialNav: 'Testimonial {current} of {total}',
    temoinEyebrow: 'IN THEIR WORDS',
    temoinSecteur: 'SECTOR',
    temoinPrecedent: 'Previous testimonial',
    temoinSuivant: 'Next testimonial',
    testimonials: [
      {
        quote: '"Civotech is a company that responds very quickly."',
        author: 'Louis Gong',
        role: 'China Civil Engineering Construction',
        initials: 'LG',
        sector: 'Construction & civil works',
        photo: 'porteEngins',
        reel: true,
      },
      {
        quote:
          '[TO BE COMPLETED: quote to be collected from the client — lead times, safety, quality of follow-up.]',
        author: '[Contact name]',
        role: '[Role · Client company]',
        initials: '··',
        sector: 'Mining',
        photo: 'actros',
        reel: false,
      },
      {
        quote:
          '[TO BE COMPLETED: quote to be collected from the client — containers, port, responsiveness.]',
        author: '[Contact name]',
        role: '[Role · Client company]',
        initials: '··',
        sector: 'Port logistics',
        photo: 'route',
        reel: false,
      },
    ],
    qhse: {
      eyebrow: 'QHSE COMMITMENT',
      title: 'Safety is not an option — it is our first deliverable.',
      lead: 'Quality, health, safety and environment guide our drivers, our fleet and our procedures, and hazardous goods above all.',
      photoAlt: 'A Civotech bitumen tanker standing at an asphalt plant.',
      items: [
        { title: 'Quality', text: 'Every operation tracked.' },
        { title: 'Health', text: 'Sound working conditions.' },
        { title: 'Safety', text: 'A recent fleet, trained crews.' },
        { title: 'Environment', text: 'Optimised routes, reduced impact.' },
      ],
    },
    cta: {
      titleStart: 'Freight to move? ',
      titleAccent: "Let's talk.",
      lead: 'We reply within one business day. The 2026 brochure is available to download.',
      primary: 'Enquire now',
      secondary: 'Download the brochure (PDF)',
      photoAlt: 'An Actros tractor unit in Civotech Group colours with its sheeted tipper.',
    },
  },

  societe: {
    hero: {
      titleStart: 'Since 2018, ',
      titleAccent: 'more than a carrier.',
      lead: 'An Ivorian company, deliberately human-sized, serving construction sites, ports, mines and industry.',
    },
    history: {
      eyebrow: 'OUR STORY',
      title: 'A road freight specialist, born in Abidjan.',
      paragraphs: [
        'Since 2018, CIVOTECH has carried every kind of freight by road: goods, construction plant and equipment, hydrocarbons, mining equipment, containers and non-radioactive dangerous goods.',
        'CIVOTECH TRANSPORT is a promise of reliability, and the ambition to bring you ever more added value in the service of your performance.',
        'Our tankers, flatbed and container semi-trailers and low-loaders travel the roads of Côte d’Ivoire and the West African sub-region, to the most demanding safety and quality standards.',
      ],
    },
    qhse: {
      eyebrow: 'MISSION & QHSE COMMITMENT',
      title: 'On time, safely, no compromise.',
      items: [
        { title: 'Quality', text: 'Every operation tracked, from loading to delivery.' },
        { title: 'Health', text: 'Sound working conditions for our crews.' },
        { title: 'Safety', text: 'A recent fleet and dedicated procedures for hazardous goods.' },
        { title: 'Environment', text: 'Routes optimised to reduce our impact.' },
      ],
    },
    people: {
      eyebrow: 'PEOPLE FIRST',
      title: 'A team that knows your sites.',
      lead: 'Drivers, dispatchers and support staff work to one simple principle: a personal relationship with every client.',
      link: 'Join us',
      photoAltChauffeur:
        'A Civotech driver in a safety vest and hard hat, standing in front of their Renault tractor unit.',
      photoAltSuivi:
        'Two Civotech dispatchers at the fleet-tracking screen, with the trucks’ live positions shown on a map of Abidjan.',
      photoAltBureau: 'A Civotech colleague at her desk, transport paperwork in hand.',
    },
    pride: {
      label: 'Our record in figures',
      eyebrow: 'OUR RECORD',
      stats: [
        { value: '+200 k t', label: 'goods carried / year' },
        { value: '+5 k', label: 'operations / year' },
        { value: '+4.5 M', label: 'km driven / year' },
        { value: '2018', label: 'year founded' },
      ],
    },
    group: {
      eyebrow: 'THE GROUP',
      title: 'Our entities',
      lead: 'Alongside transport and logistics, the group brings together three companies serving the same clients on other needs.',
      entities: [
        {
          name: 'Eazygo',
          logo: 'eazygo',
          logoAlt: 'Eazygo logo',
          text: 'Courier services, parcel transport and aviation refuelling, 24/7.',
        },
        {
          name: 'ADA',
          logo: 'ada',
          logoAlt: 'ADA logo, Assistance Distribution Auto',
          text: 'Assistance Distribution Auto: roadside assistance for motorists and vehicle distribution.',
        },
        {
          name: 'Ivoire Pare-Brise',
          logo: 'ivoirePareBrise',
          logoAlt: 'Ivoire Pare-Brise logo, an ADA brand',
          text: 'Windscreen and automotive glass replacement and repair, with partner insurers.',
        },
      ],
    },
    cta: {
      title: "Let's work together on your next journey.",
      primary: 'Get in touch',
      secondary: 'Join us',
      photoAlt: 'The Civotech fleet lined up at the roadside: side-loaders, tankers and flatbeds.',
    },
  },

  services: {
    hero: {
      titleStart: 'From the simple to the hazardous, ',
      titleAccent: 'we carry it all.',
      lead: "Five sectors and a fleet matched to every load, across Côte d'Ivoire, neighbouring countries and West Africa.",
      jumpLabel: 'Jump to sector',
    },
    sectorsIntro: {
      eyebrow: 'OUR SECTORS',
      title: 'Five fields of expertise.',
    },
    servicesIntro: {
      eyebrow: 'OUR SERVICES',
      title: 'Four flagship services.',
    },
    highlights: [
      { title: 'Bitumen', text: 'Insulated tankers, temperature controlled end to end.' },
      {
        title: 'Construction equipment',
        text: 'Low-loaders, machinery transporters, abnormal loads.',
      },
      { title: 'Containers', text: 'From the Port of Abidjan to the final destination.' },
      { title: 'Mining goods', text: 'Ore and chemical inputs, with dedicated procedures.' },
    ],
    faq: {
      eyebrow: 'FREQUENT QUESTIONS',
      title: 'Before you hand us your freight.',
      items: [
        {
          q: 'What kinds of goods do you carry?',
          a: 'Construction materials and equipment, bitumen, containers, manufactured goods, ore, chemical inputs and fuels.',
        },
        {
          q: 'Which areas do you serve?',
          a: 'The whole of Côte d’Ivoire, neighbouring countries and the West African sub-region.',
        },
        {
          q: 'Do you carry hazardous goods?',
          a: 'Yes: petroleum products, gas and mining inputs, under our QHSE commitment.',
        },
        {
          q: 'How do I get a quote?',
          a: 'Describe your need through the contact form. We reply within one business day.',
        },
      ],
    },
    cta: {
      title: 'A load to plan?',
      lead: 'Tell us the goods, the volume and the route. A real person will call you back.',
      button: 'Enquire now',
      photoAlt: 'A Civotech rig hauling a 40-foot shipping container on a dual carriageway.',
    },
  },

  projets: {
    hero: {
      titleStart: 'Sites delivered, ',
      titleAccent: 'clients who stay.',
      lead: 'Ports, roads, mines and industry: a look at the operations we run for our clients.',
    },
    cases: {
      eyebrow: 'CASE STUDIES',
      title: 'Our work',
      filterLabel: 'Filter by sector',
      filterAll: 'All',
      read: 'Read the case study',
      fields: {
        client: 'Client',
        goods: 'Goods',
        route: 'Route',
        result: 'Result',
      },
      placeholders: {
        client: '[Client]',
        route: '[Origin → destination]',
        result: '[Volume, lead time]',
      },
      photoAlt: 'Project photo placeholder',
      empty: 'No work published for this sector yet. [Case studies to be produced with Civotech.]',
    },
    gallery: {
      eyebrow: 'IN PICTURES',
      title: 'On the road with our teams.',
      items: [
        'Gallery photo placeholder: port',
        'Gallery photo placeholder: road works',
        'Gallery photo placeholder: abnormal load',
        'Gallery photo placeholder: mining site',
        'Gallery photo placeholder: tankers at the depot',
        'Gallery photo placeholder: drivers',
      ],
    },
    logos: {
      eyebrow: 'TRUSTED BY',
      title: '{count} reference clients.',
    },
    cta: {
      titleStart: 'Trust us with your ',
      titleAccent: 'next project.',
      button: 'Enquire now',
      photoAlt: 'A Civotech side-loader with its on-board crane, parked up in a yard.',
    },
  },

  talents: {
    hero: {
      titleStart: "Let's make the journey ",
      titleAccent: 'together.',
      lead: 'At Civotech, people are at the centre of what we do: our success rests on those who carry it. Joining us means joining a human-sized company that invests in its people.',
      cta: 'Send my application',
    },
    why: {
      eyebrow: 'WHY JOIN US',
      title: 'Civotech, a workplace that stretches you.',
      items: [
        {
          title: 'Health & safety',
          text: 'The health and safety of our crews comes before everything else, on the road and at the depot.',
        },
        {
          title: 'Wellbeing at work',
          text: 'Working conditions designed around everyone’s wellbeing.',
        },
        {
          title: 'Continuous training',
          text: 'Support and growing expertise throughout your time with us.',
        },
        {
          title: 'Attractive pay',
          text: 'A pay policy meant to attract and to motivate.',
        },
      ],
    },
    jobs: {
      eyebrow: 'CAREERS',
      title: 'Roles we are looking for.',
      lead: 'If you are driven, you enjoy a challenge and responsibility, and you want to be part of a growing company, there may be a place for you here.',
      badge: 'Open application',
      items: [
        {
          title: 'HGV drivers',
          text: 'Tankers, flatbeds, container chassis and low-loaders, across Côte d’Ivoire and the sub-region.',
        },
        {
          title: 'Operations officers',
          text: 'Route planning, load follow-up and day-to-day client contact.',
        },
        {
          title: 'QHSE',
          text: 'Quality, health, safety, environment: holding every operation to the standard.',
        },
        {
          title: 'Mechanics',
          text: 'Servicing and repairing the fleet, at the depot and out on the road.',
        },
      ],
      more: 'And plenty more: write to us even if your trade is not on this list.',
    },
    apply: {
      title: 'Don’t wait to bring your talent to light.',
      lead: 'One email is enough: your CV, your licences and your availability, to recrutement@civotechgroup.com.',
      primary: 'Send my application',
      secondary: 'Get in touch',
      photoAlt: 'A Civotech driver in front of their container carrier with its onboard crane.',
    },
  },

  actualite: {
    hero: {
      title: 'News',
      lead: 'Our projects, our fleet and our teams — their stories are coming here soon.',
    },
    soon: {
      badge: 'COMING SOON',
      title: 'Our first articles are on their way.',
      lead: 'In the meantime, take a look at our 2026 brochure or tell us about your project.',
      primary: 'Download the brochure',
      secondary: 'Get in touch',
    },
  },

  contact: {
    hero: {
      titleStart: 'Tell us about your ',
      titleAccent: 'freight needs.',
      lead: 'We reply within one business day. For anything urgent, call us directly.',
    },
    find: {
      eyebrow: 'FIND US',
      title: 'Two addresses in Abidjan.',
      hqLabel: 'HEAD OFFICE',
      hqName: 'Cocody Riviéra Bonoumin',
      hqDetail: '25 BP 2498 Abidjan 25',
      salesLabel: 'SALES OFFICE',
      salesName: 'Treichville, Boulevard VGE',
      salesDetail: 'Immeuble Chevalier de Clieu, 1st floor, Abidjan',
      brochureTitle: 'Civotech 2026 brochure',
      brochureMeta: 'PDF · FR / EN',
      brochureButton: 'Download',
      mapAlt: 'Map placeholder: head office and sales office in Abidjan',
      mapTitle: 'Civotech Group on Google Maps',
      mapNotice:
        'The map is provided by Google. It only loads when you ask for it: until you click, no information is sent to Google.',
      mapButton: 'Show the map',
      mapLink: 'Open in Google Maps',
    },
  },

  forms: {
    contact: {
      name: 'Name',
      company: 'Company',
      email: 'Email',
      phone: 'Phone',
      sector: 'Sector / type of goods',
      sectorPlaceholder: 'Choose a sector',
      message: 'Message',
      messagePlaceholder: 'Goods, volume, route, preferred dates',
      namePlaceholder: 'Your name',
      companyPlaceholder: 'Your company',
      emailPlaceholder: 'name@company.com',
      phonePlaceholder: '+225',
      consent:
        'I agree that my details may be used to answer my enquiry, as set out in the privacy policy.',
      submit: 'Send my enquiry',
      submitting: 'Sending…',
      sectors: ['Construction', 'Air cargo & containers', 'Industry', 'Mining', 'Fuels', 'Other'],
      success: 'Thank you — your enquiry is on its way. We will reply within one business day.',
      optional: 'optional',
    },
    application: {
      name: 'Full name',
      namePlaceholder: 'Your name',
      phone: 'Phone',
      phonePlaceholder: '+225',
      email: 'Email',
      emailPlaceholder: 'name@example.com',
      role: 'Role applied for',
      roles: ['HGV driver', 'Operations officer', 'QHSE', 'Mechanic', 'Other'],
      cv: 'CV (PDF, 5 MB max)',
      message: 'Message',
      messagePlaceholder: 'Your experience, your licences, your availability',
      submit: 'Send my application',
      submitting: 'Sending…',
      success:
        'Thank you — your application has arrived. We will be in touch if your profile matches.',
      cvNote: 'The form does not send your CV yet: please email it to us after submitting.',
    },
    errors: {
      required: 'This field is required.',
      email: 'Invalid email address.',
      consent: 'Please tick this box so that we can reply to you.',
      generic: 'Sending failed. Call us on +225 27 21 252 785 or write to info@civotechgroup.com.',
      notConfigured:
        'The form is not connected to a mailbox yet. Please write to info@civotechgroup.com or call +225 27 21 252 785.',
      tooMany: 'Too many submissions. Please wait a minute before trying again.',
    },
  },

  legal: {
    mentions: {
      title: 'Legal notice',
      lead: 'Legal information for www.civotechgroup.com. Passages marked [TO BE COMPLETED] or [TO BE VERIFIED] are awaiting information or a check from Civotech Group and must be gone before launch. Last updated: 4 December 2026.',
      sections: [
        {
          title: 'Publisher',
          body: "Civotech Group — [TO BE COMPLETED: legal form, SARL or SA] with share capital of [TO BE COMPLETED: amount] CFA francs.\nRegistered office: 25 BP 2498 Abidjan 25, Cocody Riviéra Bonoumin, Abidjan, Côte d'Ivoire.\nCommercial premises: Treichville, boulevard VGE, immeuble Chevalier de Clieu, first floor, Abidjan.\nTrade and personal property credit register (RCCM): [TO BE COMPLETED]. Taxpayer account number: [TO BE COMPLETED].\nTelephone: +225 27 21 252 785 and +225 07 88 515 613. Email: info@civotechgroup.com.\nPublication director: [TO BE COMPLETED: name and position].",
        },
        {
          title: 'Hosting',
          body: "The site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States.\nPages are served from that host's network, whose servers sit outside Côte d'Ivoire. What this means for your data is set out in the privacy policy.",
        },
        {
          title: 'Intellectual property',
          body: 'The text, visuals, photographs and the Civotech logo on this site are the property of Civotech Group unless stated otherwise. Reproduction, display or adaptation, in whole or in part, is prohibited without prior written permission.\nClient logos shown on the Projects page remain the property of their respective owners and appear solely as commercial references. [TO BE VERIFIED: each client’s agreement to being shown.]',
        },
        {
          title: 'Photo credits',
          body: 'Photographs of vehicles and operations are supplied by Civotech Group. [TO BE COMPLETED: name of the photographer, where a contract requires the credit.]',
        },
        {
          title: 'Outbound links',
          body: 'This site may link to third-party sites. Civotech Group has no control over their content and accepts no responsibility for it.',
        },
        {
          title: 'Reporting content',
          body: 'For any correction request, content removal or complaint about this site, write to info@civotechgroup.com or call +225 27 21 252 785.',
        },
        {
          title: 'Governing law',
          body: 'This site and this notice are governed by Ivorian law, in particular Law No. 2013-546 of 30 July 2013 on electronic transactions. [TO BE VERIFIED: that text has been partly amended since its adoption; the consolidated version and the exact list of mandatory disclosures are to be confirmed by legal counsel.]',
        },
      ],
    },
    confidentialite: {
      title: 'Privacy policy',
      lead: 'This policy sets out what personal data this site collects, what it is used for and the rights you have. It is drawn up with reference to Law No. 2013-450 of 19 June 2013 on the protection of personal data. Passages marked [TO BE COMPLETED] or [TO BE VERIFIED] are awaiting information or a check from Civotech Group. Last updated: 4 December 2026.',
      sections: [
        {
          title: 'Data controller',
          body: "Civotech Group, 25 BP 2498 Abidjan 25, Cocody Riviéra Bonoumin, Abidjan, Côte d'Ivoire.\nContact: info@civotechgroup.com, +225 27 21 252 785.\n[TO BE COMPLETED: number and date of the processing declaration filed with ARTCI. Law No. 2013-450 makes the processing of personal data subject to a prior declaration to that authority.]",
        },
        {
          title: 'What we collect',
          body: 'This site collects only what you type into one of its two forms.\nEnquiry: name, company, email address, telephone, sector or type of goods, message, and your agreement to be contacted.\nApplication: name, email address, telephone, role sought and message. No CV is uploaded — the form invites you to send it by email.\nNothing else is asked of you. The site creates no account and builds no profile.',
        },
        {
          title: 'Technical data',
          body: "Each time a form is submitted, the IP address of your connection is read in order to cap the number of messages per minute and screen out automated submissions. It stays in memory only, for about sixty seconds, and is neither recorded nor passed on.\nThe host's technical logs may separately retain the IP address and timestamp of requests, for periods it sets itself.",
        },
        {
          title: 'What it is used for',
          body: 'Data from the contact form is used solely to handle your enquiry and reply to it. Data from the application form is used solely to consider your application.\nIt is not sold, rented or transferred, and it is not used for any marketing without your agreement.',
        },
        {
          title: 'On what basis',
          body: 'For an enquiry: your consent, given through the form’s checkbox, and the performance of pre-contractual steps taken at your request.\nFor an application: your own initiative with a view to possible recruitment.',
        },
        {
          title: 'Who receives it',
          body: 'Your messages are sent by email to the relevant Civotech Group teams: the sales team for an enquiry, human resources for an application.\nTwo technical providers are involved in that delivery: Resend, Inc. (United States), which routes the emails, and Vercel Inc. (United States), which hosts the site. They act as processors and do not use your data for their own purposes.\nThe site has no database: once the email has gone, nothing remains on the server.\nGoogle comes into play only if you ask it to: by opening the introduction video, whose playback it hosts, or by displaying the map on the Contact page. See the “Video player” and “Map on the Contact page” sections.',
        },
        {
          title: "Transfers outside Côte d'Ivoire",
          body: "Because hosting and email delivery are handled by providers established in the United States, your data passes outside Côte d'Ivoire. [TO BE VERIFIED: any formalities required for that transfer under Law No. 2013-450 are to be confirmed with legal counsel or with ARTCI.]",
        },
        {
          title: 'For how long',
          body: 'Emails received are kept in Civotech Group’s mailboxes. [TO BE COMPLETED: retention period. As a guide: three years after the last exchange for a commercial enquiry, two years for an unsuccessful application, unless the candidate agrees to a longer period.]',
        },
        {
          title: 'Security',
          body: 'Exchanges with the site are encrypted (HTTPS). The forms include measures against automated submissions. And because the site keeps no personal data on a lasting basis, the exposed surface stays small.',
        },
        {
          title: 'Your rights',
          body: "You have the right to access, correct, delete and object to the processing of your data.\nTo exercise it, write to info@civotechgroup.com setting out your request.\nYou may also refer the matter to the Telecommunications/ICT Regulatory Authority of Côte d'Ivoire (ARTCI), which is responsible for personal data protection.",
        },
        {
          title: 'Video player',
          body: 'The home page offers an introduction video hosted on YouTube.\nUntil you click “Watch the video”, no connection is made to Google: the player is only created when the window opens.\nOnce you open it, the player is loaded from Google’s servers, which then receive your IP address and technical information about your browser. Playback starts on its own, so that load happens the moment you open the window. We use privacy-enhanced mode (youtube-nocookie.com), which limits what Google retains about the viewing.\nThat processing falls under Google’s privacy policy. No information about your browsing elsewhere on this site is passed to it.',
        },
        {
          title: 'Map on the Contact page',
          body: 'The Contact page offers a Google Maps view showing where Civotech Group is.\nUntil you click “Show the map”, no connection is made to Google: the frame is only created when you ask for it. The “Open in Google Maps” link loads nothing either — it simply opens a new tab, if you choose to.\nAs soon as you display the map, it is loaded from Google’s servers, which then receive your IP address and technical information about your browser, and which may set cookies.\nThat processing falls under Google’s own privacy policy. No information about your browsing elsewhere on this site is passed to it.',
        },
        {
          title: 'Cookies and analytics',
          body: 'This site sets no cookies, uses no advertising trackers and embeds no analytics tool. Nothing is written to your browser’s storage, with two exceptions: the video player and the map described above, and only if you open them.\nThat is why you are shown no consent banner on arrival.\n[TO BE VERIFIED: whether consent should be collected before the video player and the map load is to be confirmed by legal counsel. Both already require a click from the visitor, which serves that purpose in practice.]\n[TO BE COMPLETED: should an analytics tool be added later, this section and the collection of consent will need to be revisited.]',
        },
        {
          title: 'Changes to this policy',
          body: 'Any change to the site that alters how your data is handled will lead to an update of this page. Its date appears at the top.',
        },
      ],
    },
  },

  sectors: [
    {
      id: 'btp',
      name: 'Construction',
      short: 'Bitumen in tankers, steel, cement, precast units, aggregates.',
      long: 'Bitumen in tankers, construction equipment and materials: steel, cement, precast units, aggregates.',
      tags: ['Flatbeds', 'Semi-trailers', 'Container chassis', 'Tippers', 'Tankers'],
      image: 'bitume',
      photo: 'PHOTO · CONSTRUCTION SITE',
      photoAlt: 'Civotech bitumen tanker on station at an asphalt plant.',
    },
    {
      id: 'conteneurs',
      name: 'Air cargo & containers',
      short: "20' and 40' containers, from Abidjan across the country.",
      long: "20' and 40' containers, from greater Abidjan to the whole country and the sub-region.",
      tags: ["20'", "40'", 'Port of Abidjan'],
      image: 'route',
      photo: 'PHOTO · CONTAINERS AT THE PORT',
      photoAlt: 'Civotech tractor unit hauling a 40-foot shipping container on a dual carriageway.',
    },
    {
      id: 'industrie',
      name: 'Industry',
      short: 'Manufactured goods: chemicals, metals, agri-industry.',
      long: 'Manufactured goods for construction, chemicals, metals and agri-industry.',
      tags: ['Chemicals', 'Metals', 'Agri-industry'],
      image: 'chauffeur',
      photo: 'PHOTO · INDUSTRIAL AREA',
      photoAlt: 'Civotech driver in safety gear beside his side-loader container truck.',
    },
    {
      id: 'mine',
      name: 'Mining',
      short: 'Ore and chemical inputs: caustic soda, lime, cyanide.',
      long: 'Ore and chemical inputs for mining sites: caustic soda, lime, cyanide and other sensitive products.',
      tags: ['Ore', 'Caustic soda', 'Lime', 'Cyanide'],
      image: 'porteEngins',
      photo: 'PHOTO · MINING TRACK',
      photoAlt: 'Civotech lowbed carrying a wheel loader at sunset.',
    },
    {
      id: 'hydrocarbures',
      name: 'Fuels',
      short: 'Petroleum products and gas, on a modern, secure fleet.',
      long: 'Petroleum products, natural gas and fuels, on a modern and secure fleet.',
      tags: ['Petroleum products', 'Natural gas'],
      image: 'citerne',
      photo: 'PHOTO · FUEL TANKER',
      photoAlt: 'Civotech Hydrocarbures tanker on a dual carriageway near Abidjan.',
    },
  ],

  caseStudies: [
    {
      sector: 'btp',
      sectorLabel: 'CONSTRUCTION',
      title: 'Bitumen supply for a road construction project',
      goods: 'Bitumen in tankers',
    },
    {
      sector: 'conteneurs',
      sectorLabel: 'CONTAINERS',
      title: 'Container haulage out of the Port of Abidjan',
      goods: "20' / 40' containers",
    },
    {
      sector: 'mine',
      sectorLabel: 'MINING',
      title: 'Delivering chemical inputs to a mining site',
      goods: 'Chemical inputs',
    },
    {
      sector: 'industrie',
      sectorLabel: 'INDUSTRY',
      title: 'Scheduled deliveries for a manufacturer',
      goods: 'Manufactured goods',
    },
    {
      sector: 'hydrocarbures',
      sectorLabel: 'FUELS',
      title: 'Distribution of petroleum products',
      goods: 'Fuels',
    },
    {
      sector: 'btp',
      sectorLabel: 'CONSTRUCTION',
      title: 'Abnormal load: construction machinery convoy',
      goods: 'Construction machinery',
    },
  ],
};
