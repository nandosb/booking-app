export interface ServiceOption {
  id: string
  nameEs: string
  nameEn: string
  description?: string
}

export const services: ServiceOption[] = [
  {
    id: 'degustacion',
    nameEs: 'Menú Degustación',
    nameEn: 'Tasting Menu',
  },
  {
    id: 'carta',
    nameEs: 'A la Carta',
    nameEn: 'À la Carte',
  },
  {
    id: 'brunch',
    nameEs: 'Brunch',
    nameEn: 'Brunch',
  },
  {
    id: 'especial',
    nameEs: 'Experiencia Especial',
    nameEn: 'Special Experience',
  },
]
