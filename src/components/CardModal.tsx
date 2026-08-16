import { useEffect, useState } from 'react'
import { Button, Field, Input, Select, Stack } from '../ui'
import type { Card, Prioridad, Area } from '../data/kanban'
import { PRIORIDADES, PRIORIDAD_LABEL, AREA_LABEL } from '../data/kanban'

type CardModalProps = {
  card: Card | null
  areas: Area[]
  onSave: (card: Card) => void
  onDelete: (id: string) => void
  onClose: () => void
}

export function CardModal({ card, areas, onSave, onDelete, onClose }: CardModalProps) {
  const [titulo, setTitulo] = useState(card?.titulo ?? '')
  const [descripcion, setDescripcion] = useState(card?.descripcion ?? '')
  const [prioridad, setPrioridad] = useState<Prioridad>(card?.prioridad ?? 'media')
  const [area, setArea] = useState<Area>(card?.area ?? 'personal')
  const [fecha, setFecha] = useState(card?.fecha ?? '')
  const [confirmandoBorrar, setConfirmandoBorrar] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!card) return null

  const guardar = () => {
    if (!titulo.trim()) return
    onSave({
      ...card,
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      prioridad,
      area,
      fecha: fecha || undefined,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Detalle de la tarjeta"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="font-display text-2xl text-foreground">Editar tarjeta</h2>

        <Stack gap="md" className="mt-4">
          <Field label="Título" htmlFor="card-titulo" required>
            <Input
              id="card-titulo"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="¿Qué hay que hacer?"
            />
          </Field>

          <Field label="Descripción" htmlFor="card-descripcion">
            <textarea
              id="card-descripcion"
              className="bp-input"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalle corto…"
              rows={3}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Prioridad" htmlFor="card-prioridad">
              <Select
                id="card-prioridad"
                value={prioridad}
                onChange={(e) => setPrioridad(e.target.value as Prioridad)}
                options={PRIORIDADES.map((p) => ({ value: p, label: PRIORIDAD_LABEL[p] }))}
              />
            </Field>

            <Field label="Área" htmlFor="card-area">
              <Select
                id="card-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                options={areas.map((a) => ({ value: a, label: AREA_LABEL[a] ?? a }))}
              />
            </Field>
          </div>

          <Field label="Fecha (opcional)" htmlFor="card-fecha">
            <Input
              id="card-fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </Field>
        </Stack>

        <div className="mt-6 flex items-center justify-between gap-3">
          {confirmandoBorrar ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">¿Borrar?</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  onDelete(card.id)
                  setConfirmandoBorrar(false)
                }}
              >
                Sí, borrar
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setConfirmandoBorrar(false)}>
                No
              </Button>
            </div>
          ) : (
            <Button variant="secondary" size="sm" onClick={() => setConfirmandoBorrar(true)}>
              Borrar
            </Button>
          )}

          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={onClose}>
              Cancelar
            </Button>
            <Button size="sm" onClick={guardar} disabled={!titulo.trim()}>
              Guardar
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
