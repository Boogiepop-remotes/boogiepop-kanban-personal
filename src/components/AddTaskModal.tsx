import { useEffect, useState } from 'react';
import { Button, Field, Input, Select, Stack } from '../ui';
import type { CardItem, Priority, Column } from '../types';

type AddTaskModalProps = {
  columns: Column[];
  onSave: (card: CardItem, columnId: string) => void;
  onClose: () => void;
};

const PRIORITY_LABEL: Record<Priority, string> = {
  baja: 'Baja',
  media: 'Media',
  alta: 'Alta',
};

export function AddTaskModal({ columns, onSave, onClose }: AddTaskModalProps) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [prioridad, setPrioridad] = useState<Priority>('media');
  const [estado, setEstado] = useState(columns[0]?.id ?? '');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const guardar = () => {
    if (!titulo.trim() || !estado) return;
    const card: CardItem = {
      id: `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: titulo.trim(),
      description: descripcion.trim(),
      priority: prioridad,
      area: 'personal',
    };
    onSave(card, estado);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Agregar tarea"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-2xl text-foreground">Agregar tarea</h2>

        <Stack gap="md" className="mt-4">
          <Field label="Tarea" htmlFor="task-titulo" required>
            <Input
              id="task-titulo"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="¿Qué hay que hacer?"
            />
          </Field>

          <Field label="Estado" htmlFor="task-estado" required>
            <Select
              id="task-estado"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              options={columns.map((c) => ({ value: c.id, label: c.title }))}
            />
          </Field>

          <Field label="Prioridad" htmlFor="task-prioridad">
            <Select
              id="task-prioridad"
              value={prioridad}
              onChange={(e) => setPrioridad(e.target.value as Priority)}
              options={(Object.keys(PRIORITY_LABEL) as Priority[]).map((p) => ({
                value: p,
                label: PRIORITY_LABEL[p],
              }))}
            />
          </Field>

          <Field label="Descripción" htmlFor="task-descripcion">
            <textarea
              id="task-descripcion"
              className="bp-input"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalle corto…"
              rows={3}
            />
          </Field>
        </Stack>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancelar
          </Button>
          <Button size="sm" onClick={guardar} disabled={!titulo.trim() || !estado}>
            Agregar
          </Button>
        </div>
      </div>
    </div>
  );
}
