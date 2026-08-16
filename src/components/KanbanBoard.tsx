import { useState } from 'react';
import { Card, Badge, Text, EmptyState, Button } from '../ui';
import type { Column } from '../types';

interface KanbanBoardProps {
  tablero: Column[];
  onTableroChange: (nuevo: Column[]) => void;
  onDeleteColumn: (columnId: string) => void;
}

const PRIORITY_TONE: Record<string, 'accent' | 'muted' | 'ok' | 'warn'> = {
  alta: 'warn',
  media: 'accent',
  baja: 'muted',
};

const AREA_LABEL: Record<string, string> = {
  trabajo: 'Trabajo',
  personal: 'Personal',
  estudio: 'Estudio',
};

export function KanbanBoard({ tablero, onTableroChange, onDeleteColumn }: KanbanBoardProps) {
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; fromColumnId: string } | null>(null);

  const handleDragStart = (cardId: string, fromColumnId: string) => {
    setDraggedCard({ cardId, fromColumnId });
  };

  const handleDrop = (toColumnId: string) => {
    if (!draggedCard) return;
    if (draggedCard.fromColumnId === toColumnId) {
      setDraggedCard(null);
      return;
    }

    const nuevo = tablero.map((col) => {
      if (col.id === draggedCard.fromColumnId) {
        return { ...col, cards: col.cards.filter((c) => c.id !== draggedCard.cardId) };
      }
      if (col.id === toColumnId) {
        const card = tablero
          .find((c) => c.id === draggedCard.fromColumnId)
          ?.cards.find((c) => c.id === draggedCard.cardId);
        return card ? { ...col, cards: [...col.cards, card] } : col;
      }
      return col;
    });

    onTableroChange(nuevo);
    setDraggedCard(null);
  };

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {tablero.map((col) => (
        <div
          key={col.id}
          className="rounded-xl border border-border bg-surface p-4 shadow-sm"
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(col.id)}
        >
          <div className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
            <Text className="font-display text-lg font-semibold text-foreground">{col.title}</Text>
            <div className="flex items-center gap-2">
              <Badge tone="muted">{col.cards.length}</Badge>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onDeleteColumn(col.id)}
                title={`Borrar columna ${col.title}`}
              >
                ✕
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {col.cards.length === 0 ? (
              <EmptyState title="Sin cards" hint="Arrastrá una card acá" />
            ) : (
              col.cards.map((card) => (
                <Card
                  key={card.id}
                  className="cursor-grab bp-card-interactive rounded-lg border border-border/80 bg-card shadow-sm transition-shadow hover:shadow-md"
                  draggable
                  onDragStart={() => handleDragStart(card.id, col.id)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <Text className="font-medium text-foreground">{card.title}</Text>
                    <Badge tone={PRIORITY_TONE[card.priority] ?? 'muted'}>{card.priority}</Badge>
                  </div>
                  {card.description && (
                    <Text className="mt-1.5 text-sm text-foreground/80">{card.description}</Text>
                  )}
                  <div className="mt-3 flex items-center gap-2 border-t border-border/50 pt-2">
                    <Badge tone="accent">{AREA_LABEL[card.area] ?? card.area}</Badge>
                    {card.date && <Text className="text-xs text-foreground/70">{card.date}</Text>}
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
