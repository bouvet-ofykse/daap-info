
export type ProgramPunkt = {
  tid: string
  tittel: string
  beskrivelse: string
}

export type Sted = {
  rolle: string
  navn: string
  adresse: string
  tid: string
  kartUrl: string
  merknad?: string
}

export type PraktiskInfo = {
  tittel: string
  tekst: string
  lenke?: {
    tekst: string
    url: string
  }
}

export type Fadder = {
  navn: string
  for: 'Aksel' | 'Henrik' | 'Begge'
}

export type FaqPunkt = {
  spørsmål: string
  svar: string
}

export const dapInfo = {
  barn: ['Aksel', 'Henrik'] as const,
  etternavn: 'Haugberg Fykse',
  dato: '2027-01-09T15:00:00+01:00',
  datoTekst: 'Lørdag 9. januar 2027',
  klokkeslett: 'kl. 15.00',
  intro:
    'Vi gleder oss til å feire dåpen til Aksel og Henrik sammen med dere. Her finner dere stort sett alt dere trenger å vite om dagen. Denne siden vil bli oppdatert med eventuelle endringer dersom dette skulle bli aktuelt.',
  program: [
    {
      tid: '14.45',
      tittel: 'Oppmøte i kirken',
      beskrivelse: 'Kom gjerne litt tidlig, så unngår vil forsinkelser eller forstyrrelser. Bruk inngangen fra Munkegata. Reserverte plasser for familie og faddere.',
    },
    {
      tid: '15.00',
      tittel: 'Gudstjeneste med dåp',
      beskrivelse: 'Gudstjenesten varer omtrent en time.',
    },
    {
      tid: '16.15',
      tittel: 'Fotografering i kirken',
      beskrivelse: 'Vi tar noen fellesbilder i kirken. Om været tillater det, kan også noen bilder tas ute.',
    },
    {
      tid: '17.00',
      tittel: 'Dåpsmiddag',
      beskrivelse: 'Middag, kake og kaffe i Trondheim frikirke.',
    },
  ] satisfies ProgramPunkt[],
  steder: [
    {
      rolle: 'Dåp',
      navn: 'Nidarosdomen',
      adresse: 'Kongsgårdsgata 2, 7013 Trondheim',
      tid: 'kl. 15.00',
      kartUrl: 'https://maps.google.com/?q=Nidarosdomen',
      merknad: 'Parkering tilgjengelig i Munkegata retning torvet',
    },
    {
      rolle: 'Dåpsmiddag',
      navn: 'Trondheim frikirke',
      adresse: 'Brøsetvegen 145A, 7048 Trondheim',
      tid: 'kl. 17.00',
      kartUrl: 'https://maps.google.com/?q=Trondheim+frikirke',
      merknad: 'Omtrent 15 minutter med bil fra Nidarosdomen. Gratis parkering utenfor lokalet, følg skilting',
    },
  ] satisfies Sted[],
  praktisk: [
    {
      tittel: 'Antrekk',
      tekst: 'Pent antrekk. Nidarosdomen kan være litt kald i januar og vi anbefaler derfor å ta med litt ekstra tøy til dem som lett fryser.',
    },
    // {
    //   tittel: 'Barn',
    //   tekst: 'Barn er hjertelig velkomne – både i kirken og på middagen. Vi lager en ordning der barna kan leke i selskapslokalet.',
    // },
    {
      tittel: 'Gaver',
      tekst: 'Vi har opprettet en ønskeliste om noen ønsker å kjøpe gaver. Ønsker dere å gi pengegaver, benytt Vipps eller ta kontakt med oss for kontonummer. ',
      lenke: {
        tekst: 'Se ønskelisten her',
        url: 'https://onsk.no/lists/rld-rl1?sid=927vtjgfbg1156ml',
      },
    },
    {
      tittel: 'Allergier',
      tekst: 'Gi beskjed om eventuelle allergier eller andre hensyn når du svarer, så ordner vi det.',
    },
  ] satisfies PraktiskInfo[],
  faddere: [
    { navn: 'Anna Katarina Kvandal', for: 'Aksel' },
    { navn: 'Frida Skauvik Aune', for: 'Henrik' },
    { navn: 'Odin Kvalvåg Dahlen', for: 'Begge' },
    { navn: 'Anne Veie Plauborg', for: 'Begge' },
  ] satisfies Fadder[],
  svar: {
    frist: '10. desember 2026',
    kontakter: [
      { navn: 'Pappa', telefon: '+4745260118', visning: '45260118' },
      { navn: 'Mamma', telefon: '+4748142518', visning: '48142518' },
    ],
    epost: 'olav.fykse@gmail.no',
  },
  faq: [
    {
      spørsmål: 'Er det lov å ta bilder under dåpen?',
      svar: 'Kirken ønsker at det ikke fotograferes under selve dåpshandlingen. Vi organiserer en egen fotograf for dette. Etter prosesjonen samles vi midt i kirken, og det er mulig å ta bilder sammen med familie. ',
    },
    {
      spørsmål: 'Er det satt opp transport mellom kirken og middagen?',
      svar: 'Vi satser på å organisere samkjøring. Hvis du ikke har egen bil eller skyss, ta kontakt med oss så finner vi en løsning.',
    },
    {
      spørsmål: 'Hvor kan jeg parkere?',
      svar: 'Det er betalt parkering utenfor Nidarosdomen i Munkegata, retning torvet. Utenfor Frikirken er det gratis parkering, følg skilting.',
    },
    {
      spørsmål: 'Jeg er tilreisende, hvor kan jeg bo?',
      svar: 'Vi har begrenset antall overnattingsplasser hos oss, så vi anbefaler hotell på Tiller, Lerkdendal eller i midtbyen.',
    },
  ] satisfies FaqPunkt[],
}
