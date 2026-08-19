export interface StageBadge {
  text: string;
  tone: 'free' | 'credits';
}

export interface Stage {
  id: string;
  name: string;
  badge?: StageBadge;
}

export interface Vacancy {
  title: string;
  status: string;
  tags: readonly string[];
  applications: number;
  weeklyNote: string;
  credits: string;
  creditsLabel: string;
}

export const VACANCY: Vacancy = {
  title: 'HRBP',
  status: 'Publicada',
  tags: ['CDMX', '+ 3 años exp.'],
  applications: 10,
  weeklyNote: '0 en la última semana',
  credits: '97.070',
  creditsLabel: 'Sin asignar',
};

export const STAGES: readonly Stage[] = [
  {
    id: 'evaluacion-cv',
    name: 'Evaluación CV',
    badge: { text: 'Gratis', tone: 'free' },
  },
  {
    id: 'role-play',
    name: 'Role Play',
    badge: { text: '0 créd.', tone: 'credits' },
  },
  {
    id: 'seleccionado',
    name: 'Seleccionado',
  },
];

export const TABS = ['Info Vacante', 'Candidatos', 'CVs Importados'] as const;
