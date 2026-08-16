export type Prioridad = 'baja' | 'media' | 'alta'
export type Area = string

export type Card = {
  id: string
  titulo: string
  descripcion: string
  prioridad: Prioridad
  area: Area
  fecha?: string
}

export type Columna = {
  id: string
  titulo: string
  cardIds: string[]
}

export type Tablero = {
  columnas: Columna[]
  cards: Record<string, Card>
  areas: Area[]
}

export const PRIORIDADES: Prioridad[] = ['baja', 'media', 'alta']

export const PRIORIDAD_LABEL: Record<Prioridad, string> = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
}

export const PRIORIDAD_TONE: Record<Prioridad, 'muted' | 'ok' | 'warn'> = {
  baja: 'muted',
  media: 'ok',
  alta: 'warn',
}

export const AREAS_INICIALES: Area[] = ['trabajo', 'personal', 'estudio']

export const AREA_LABEL: Record<string, string> = {
  trabajo: 'Trabajo',
  personal: 'Personal',
  estudio: 'Estudio',
}

export function areaLabel(area: Area): string {
  return AREA_LABEL[area] ?? area
}

export function crearTableroInicial(): Tablero {
  const cards: Record<string, Card> = {
    c1: {
      id: 'c1',
      titulo: 'Planificar la semana',
      descripcion: 'Definir las 3 prioridades principales del lunes.',
      prioridad: 'alta',
      area: 'trabajo',
      fecha: new Date().toISOString().slice(0, 10),
    },
    c2: {
      id: 'c2',
      titulo: 'Leer un capítulo',
      descripcion: 'Avanzar con el libro de productividad.',
      prioridad: 'media',
      area: 'estudio',
    },
    c3: {
      id: 'c3',
      titulo: 'Llamar a la familia',
      descripcion: 'Ponerse al día con los pendientes.',
      prioridad: 'baja',
      area: 'personal',
    },
  }

  return {
    columnas: [
      { id: 'por-hacer', titulo: 'Por hacer', cardIds: ['c1', 'c2'] },
      { id: 'en-curso', titulo: 'En curso', cardIds: ['c3'] },
      { id: 'hecho', titulo: 'Hecho', cardIds: [] },
    ],
    cards,
    areas: [...AREAS_INICIALES],
  }
}

const STORAGE_KEY = 'kanban-personal-v1'

export function cargarTablero(): Tablero {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return crearTableroInicial()
    const parsed = JSON.parse(raw) as Tablero
    if (!parsed.columnas || !parsed.cards || !parsed.areas) return crearTableroInicial()
    return parsed
  } catch {
    return crearTableroInicial()
  }
}

export function guardarTablero(tablero: Tablero) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tablero))
}

export function resetearTablero(): Tablero {
  localStorage.removeItem(STORAGE_KEY)
  return crearTableroInicial()
}

export function generarId(): string {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}
