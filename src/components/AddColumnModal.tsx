import { useEffect, useState } from 'react';
import { Button, Field, Input, Stack } from '../ui';

type AddColumnModalProps = {
  onSave: (title: string) => void;
  onClose: () => void;
};

export function AddColumnModal({ onSave, onClose }: AddColumnModalProps) {
  const [titulo, setTitulo] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const guardar = () => {
    if (!titulo.trim()) return;
    onSave(titulo.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Agregar columna"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-2xl text-foreground">Agregar columna</h2>

        <Stack gap="md" className="mt-4">
          <Field label="Nombre de la columna" htmlFor="columna-titulo" required>
            <Input
              id="columna-titulo"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: En revisión"
              autoFocus
            />
          </Field>
        </Stack>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Cancelar
          </Button>
          <Button size="sm" onClick={guardar} disabled={!titulo.trim()}>
            Agregar
          </Button>
        </div>
      </div>
    </div>
  );
}
