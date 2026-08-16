import { KanbanBoard } from '../components/KanbanBoard';
import type { Column } from '../types';

interface KanbanPageProps {
  tablero: Column[];
  onTableroChange: (nuevo: Column[]) => void;
  onDeleteColumn: (columnId: string) => void;
}

export default function KanbanPage({ tablero, onTableroChange, onDeleteColumn }: KanbanPageProps) {
  return (
    <div className="flex flex-col gap-4">
      <KanbanBoard tablero={tablero} onTableroChange={onTableroChange} onDeleteColumn={onDeleteColumn} />
    </div>
  );
}
