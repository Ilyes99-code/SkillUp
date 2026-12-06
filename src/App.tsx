// src/App.tsx
import { Routes, Route, Navigate } from "react-router-dom";
import useLocalStorage from "./hooks/useLocalStorage";
import MainLayout from "./components/MainLayout";
import HomePage from "./pages/HomePage";
import ResourcesPage from "./pages/ResourcesPage";
import ResourceDetailPage from "./pages/ResourceDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import RevisionsPage from "./pages/RevisionsPage";
import AssistantPage from "./pages/AssistantPage";
import NotFoundPage from "./pages/NotFoundPage";
import type { NewTask, Resource, Task } from "./types/types";

function App() {
  // Shared state lives here and is passed down with props; both are saved in localStorage
  const [favorites, setFavorites] = useLocalStorage<Resource[]>("skillup:favoris", []);
  const [tasks, setTasks] = useLocalStorage<Task[]>("skillup:tasks", []);

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  const toggleFavorite = (resource: Resource) =>
    setFavorites((prev) =>
      prev.some((f) => f.id === resource.id)
        ? prev.filter((f) => f.id !== resource.id) // remove
        : [...prev, resource]                       // add (never twice, thanks to the check above)
    );

  const addTask = (task: NewTask) =>
    setTasks((prev) => [...prev, { ...task, id: crypto.randomUUID(), status: "in_progress" }]);

  const toggleTask = (id: string) =>
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "done" ? "in_progress" : "done" } : t
      )
    );

  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage tasks={tasks} favorites={favorites} />} />
        <Route path="ressources"
               element={<ResourcesPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />} />
        <Route path="ressources/:id"
               element={<ResourceDetailPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />} />
        <Route path="favoris"
               element={<FavoritesPage favorites={favorites} onToggleFavorite={toggleFavorite} />} />
        <Route path="revisions"
               element={<RevisionsPage tasks={tasks} onAddTask={addTask}
                                       onToggleTask={toggleTask} onDeleteTask={deleteTask} />} />
        <Route path="assistant" element={<AssistantPage />} />
        <Route path="accueil" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
export default App;
