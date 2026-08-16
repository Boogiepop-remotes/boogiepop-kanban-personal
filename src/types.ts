export type Priority = 'baja' | 'media' | 'alta';
export type Area = 'trabajo' | 'personal' | 'estudio';

export interface CardItem {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  area: Area;
  date?: string;
}

export interface Column {
  id: string;
  title: string;
  cards: CardItem[];
}
