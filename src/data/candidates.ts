export type StatusTone = 'rejected' | 'progress' | 'waiting';

export interface RejectionDetail {
  /** Stage the candidate was dropped at, e.g. "Evaluación de CV". */
  stage: string;
  /** Human reason shown as the panel headline. */
  reason: string;
  /** Model- or recruiter-authored body. May be long and contain light markdown. */
  feedback: string;
  by: string;
  when: string;
  notified: string;
  /**
   * Only set for operational failures with a real fix (an invitation that
   * timed out, say) — never for a genuine assessment. A human "no encaja"
   * or a Serena fit analysis stands; there's nothing to offer a button for.
   */
  action?: { label: string };
}

export interface Score {
  id: string;
  /** Full name shown in the panel, e.g. "Puntaje Serena". */
  label: string;
  /** Two-to-three letter form used by the card strip. */
  short: string;
  value: number;
  max: number;
}

export interface Candidate {
  id: string;
  name: string;
  experience: string;
  applied: string;
  /** Grows without touching the card layout — the strip and panel both adapt. */
  scores: readonly Score[];
  status: string;
  statusTone: StatusTone;
  detail?: RejectionDetail;
}

const LONG_FEEDBACK =
  'El perfil no se alinea con los requisitos técnicos de la vacante, ya que no se menciona ' +
  'experiencia en programación web ni conocimientos en JavaScript, Python, Java, HTML, CSS o Git.\n' +
  '- **Ubicación:** No se especifica la ciudad de residencia, pero no está dispuesta a reubicarse, ' +
  'lo cual podría ser un inconveniente si la posición requiere presencia en Colombia.\n' +
  '- **Requisitos deseables:** No se cumplen los requisitos deseables, lo cual impacta ' +
  'negativamente en la alineación.\n' +
  '- **Umbral mínimo:** 10\n' +
  '- **Puntaje obtenido:** 20/100\n' +
  '- **Decisión:** No válida (no alcanza el umbral)\n' +
  '*Recomendación: no cumple con los requisitos esenciales para el cargo de Desarrollador/a de ' +
  'Software Junior, ya que su perfil está más orientado a la gestión de proyectos y análisis de datos.*';

export const CANDIDATES: Record<string, readonly Candidate[]> = {
  'evaluacion-cv:rejected': [
    {
      id: 'jemima',
      name: 'Jemima Berdugo',
      experience: '6 años',
      applied: 'Aplicó hace 8 días',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 24, max: 100 }],
      status: 'Evaluación de CV',
      statusTone: 'rejected',
      detail: {
        stage: 'Evaluación de CV',
        reason: 'No alcanza el umbral mínimo',
        feedback: LONG_FEEDBACK,
        by: 'Serena IA',
        when: 'hace 8 días',
        notified: 'Informado',
      },
    },
  ],
  'role-play:rejected': [
    {
      id: 'jhoer-1',
      name: 'Jhoer Sebastian Perez Castillo',
      experience: '6 años',
      applied: 'Aplicó hace 2 meses',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 85, max: 100 }, { id: 'serena', label: 'Puntaje Serena', short: 'SER', value: 85, max: 100 }, { id: 'roleplay', label: 'Role Play', short: 'RP', value: 78, max: 100 }],
      status: 'Etapa expirada',
      statusTone: 'rejected',
      detail: {
        stage: 'Role Play',
        reason: 'Etapa expirada',
        feedback: 'La entrevista expiró y la aplicación fue rechazada automáticamente.',
        by: 'Serena IA',
        when: 'hace 6 meses',
        notified: 'No aplica',
        action: { label: 'Reenviar invitación' },
      },
    },
    {
      id: 'johann',
      name: 'Johann David Calle',
      experience: '4 años',
      applied: 'Aplicó hace 12 meses',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 72, max: 100 }, { id: 'serena', label: 'Puntaje Serena', short: 'SER', value: 61, max: 100 }, { id: 'roleplay', label: 'Role Play', short: 'RP', value: 54, max: 100 }, { id: 'psico', label: 'Psicométrico', short: 'PSI', value: 69, max: 100 }],
      status: 'No encaja con cultura',
      statusTone: 'rejected',
      detail: {
        stage: 'Role Play',
        reason: 'No encaja con cultura',
        feedback: 'No encaja.',
        by: 'jperez@valuapp.io',
        when: 'hace 12 meses',
        notified: 'No aplica',
      },
    },
    {
      id: 'laura',
      name: 'Laura Gómez',
      experience: '6 años',
      applied: 'Aplicó hace 10 meses',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 20, max: 100 }],
      status: 'Evaluación de CV',
      statusTone: 'rejected',
      detail: {
        stage: 'Evaluación de CV',
        reason: 'No alcanza el umbral mínimo',
        feedback: LONG_FEEDBACK,
        by: 'Serena IA',
        when: 'hace 10 meses',
        notified: 'Informado',
      },
    },
    {
      id: 'jhoer-2',
      name: 'Jhoer Sebastian Perez Castillo',
      experience: '6 años',
      applied: 'Aplicó hace 3 meses',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 68, max: 100 }, { id: 'serena', label: 'Puntaje Serena', short: 'SER', value: 71, max: 100 }],
      status: 'Entrevista expirada',
      statusTone: 'rejected',
      detail: {
        stage: 'Role Play',
        reason: 'Entrevista expirada',
        feedback: 'La entrevista expiró y la aplicación fue rechazada automáticamente.',
        by: 'Serena IA',
        when: 'hace 6 meses',
        notified: 'No aplica',
        action: { label: 'Reenviar invitación' },
      },
    },
  ],
  'role-play:active': [
    {
      id: 'javier',
      name: 'Javier Stevenson Contreras Rojas',
      experience: '10 años',
      applied: 'Aplicó hace 2 meses',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 85, max: 100 }, { id: 'serena', label: 'Puntaje Serena', short: 'SER', value: 83, max: 100 }, { id: 'psico', label: 'Psicométrico', short: 'PSI', value: 91, max: 100 }],
      status: 'Esperando acción manual',
      statusTone: 'waiting',
    },
    {
      id: 'javier-2',
      name: 'Javier Stevenson Contreras Rojas',
      experience: '9 años',
      applied: 'Aplicó hace 4 meses',
      scores: [{ id: 'cv', label: 'Puntaje CV', short: 'CV', value: 65, max: 100 }, { id: 'serena', label: 'Puntaje Serena', short: 'SER', value: 58, max: 100 }, { id: 'psico', label: 'Psicométrico', short: 'PSI', value: 72, max: 100 }, { id: 'roleplay', label: 'Role Play', short: 'RP', value: 66, max: 100 }, { id: 'tec', label: 'Prueba técnica', short: 'TEC', value: 80, max: 100 }],
      status: 'En progreso',
      statusTone: 'progress',
    },
  ],
};

export function candidatesFor(stageId: string, group: 'active' | 'rejected') {
  return CANDIDATES[`${stageId}:${group}`] ?? [];
}
