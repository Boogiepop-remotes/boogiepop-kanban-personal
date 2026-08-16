import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Button, Badge, Text } from './ui';
import KanbanPage from './pages/KanbanPage';
import { AddTaskModal } from './components/AddTaskModal';
import { AddColumnModal } from './components/AddColumnModal';
import type { CardItem, Column } from './types';

const DEFAULT_COLUMNS: Column[] = [
  {
    id: 'todo',
    title: 'Por hacer',
    cards: [
      { id: 'c1', title: 'Planificar semana', description: 'Organizar tareas y prioridades', priority: 'media', area: 'personal' },
      { id: 'c2', title: 'Leer documentación', description: 'Revisar docs de Vite', priority: 'baja', area: 'estudio' },
    ],
  },
  {
    id: 'doing',
    title: 'En curso',
    cards: [
      { id: 'c3', title: 'Diseñar kanban', description: 'Definir columnas y cards', priority: 'alta', area: 'trabajo' },
    ],
  },
  {
    id: 'done',
    title: 'Hecho',
    cards: [],
  },
];

const STORAGE_KEY = 'kanban-personal-state';

function loadState(): Column[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Column[];
      if (Array.isArray(parsed) && parsed.length >= 2) return parsed;
    }
  } catch {
    // ignore
  }
  return DEFAULT_COLUMNS;
}

function App() {
  const [columns, setColumns] = useState<Column[]>(loadState);
  const [dark, setDark] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showAddColumn, setShowAddColumn] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
  }, [columns]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const addColumn = (title: string) => {
    if (columns.length >= 6) return;
    const newColumn: Column = {
      id: `col-${Date.now()}`,
      title,
      cards: [],
    };
    setColumns((prev) => [...prev, newColumn]);
    setShowAddColumn(false);
  };

  const handleTableroChange = (nuevo: Column[]) => {
    setColumns(nuevo);
  };

  const deleteColumn = (columnId: string) => {
    setColumns((prev) => prev.filter((col) => col.id !== columnId));
  };

  const handleAddTask = (card: CardItem, columnId: string) => {
    setColumns((prev) =>
      prev.map((col) => (col.id === columnId ? { ...col, cards: [...col.cards, card] } : col))
    );
    setShowAddTask(false);
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <Badge tone="accent">Kanban</Badge>
              <Text className="text-xl font-display font-semibold">Kanban Personal</Text>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={() => setDark(!dark)}>
                {dark ? '☀️ Claro' : '🌙 Oscuro'}
              </Button>
              <Button variant="primary" onClick={() => setShowAddTask(true)}>
                + Tarea
              </Button>
              <Button variant="secondary" onClick={() => setShowAddColumn(true)} disabled={columns.length >= 6}>
                + Columna
              </Button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6">
          <Routes>
            <Route path="/" element={<KanbanPage tablero={columns} onTableroChange={handleTableroChange} onDeleteColumn={deleteColumn} />} />
            <Route path="*" element={<KanbanPage tablero={columns} onTableroChange={handleTableroChange} onDeleteColumn={deleteColumn} />} />
          </Routes>
        </main>
        {showAddTask && (
          <AddTaskModal
            columns={columns}
            onSave={handleAddTask}
            onClose={() => setShowAddTask(false)}
          />
        )}
        {showAddColumn && (
          <AddColumnModal
            onSave={addColumn}
            onClose={() => setShowAddColumn(false)}
          />
        )}
      </div>
    </HashRouter>
  );
}

export default App;
