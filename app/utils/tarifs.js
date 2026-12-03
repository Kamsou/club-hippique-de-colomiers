export const TARIF_SEASON = '2026-2027'

export const tarifSections = [
  {
    key: 'cours',
    title: 'Cours',
    subtitle: 'Formules adaptées à tous les niveaux',
    tarifs: [
      {
        title: 'Cours Poney Club',
        items: [
          { label: 'Trimestre', price: '220 €' },
          { label: 'Année', price: '660 €' },
          { label: 'Année, 2 cours/sem.', price: '1250 €' }
        ],
        note: '1 cours par semaine, sauf mention contraire',
        tag: 'Enfants'
      },
      {
        title: 'Cours Petits Jockeys',
        items: [
          { label: 'Année', price: '500 €' },
          { label: 'La séance', price: '15 €' }
        ],
        tag: '4-6 ans'
      },
      {
        title: 'Cours particuliers',
        items: [
          { label: 'À la séance', price: '40 €' },
          { label: 'Carte 10 cours', price: '350 €' }
        ]
      },
      {
        title: 'Cours propriétaires',
        items: [
          { label: 'Particulier (enfants et adultes)', price: '40 €' },
          { label: 'Collectif (enfants et adultes)', price: '20 €' }
        ]
      }
    ]
  },
  {
    key: 'stages',
    title: 'Stages',
    subtitle: 'Formules à la carte pendant les vacances',
    tarifs: [
      {
        title: 'Adhérents',
        items: [
          { label: 'Demi-journée', price: '35 €' },
          { label: 'Journée', price: '65 €' },
          { label: '5 demi-journées', price: '160 €' },
          { label: '5 journées', price: '300 €' }
        ]
      },
      {
        title: 'Non-adhérents',
        items: [
          { label: 'Demi-journée', price: '40 €' },
          { label: 'Journée', price: '70 €' },
          { label: '5 demi-journées', price: '180 €' },
          { label: '5 journées', price: '320 €' }
        ],
        note: 'Accessible à tous, avec ou sans adhésion'
      }
    ]
  },
  {
    key: 'pensions',
    title: 'Pensions',
    subtitle: 'Hébergement et locations pour vos équidés',
    tarifs: [
      {
        title: 'Pensions équidés',
        items: [
          { label: 'Box + Paddock', price: '450 €', unit: '/ mois' },
          { label: 'Pré (troupeau)', price: '300 €', unit: '/ mois' }
        ],
        note: 'Soins et alimentation inclus'
      },
      {
        title: 'Location équidé',
        items: [
          { label: 'Pension complète', price: '600 €', unit: '/ mois' },
          { label: 'Demi-pension', price: '300 €', unit: '/ mois' }
        ]
      }
    ]
  },
  {
    key: 'adhesion',
    title: 'Adhésion',
    subtitle: 'Cotisations et licences obligatoires',
    tarifs: [
      {
        title: 'Cotisation annuelle',
        items: [
          { label: 'Adulte', price: '165 €' },
          { label: 'Enfant', price: '150 €' },
          { label: 'Externe', price: '180 €' }
        ],
        tag: 'Obligatoire',
        note: 'Réduction de 20% pour les membres de la même famille'
      },
      {
        title: 'Licence FFE',
        items: [
          { label: 'Majeur', price: '40 €' },
          { label: 'Mineur', price: '29 €' }
        ],
        note: 'Obligatoire pour monter, elle permet aussi de faire de la compétition'
      }
    ]
  }
]
