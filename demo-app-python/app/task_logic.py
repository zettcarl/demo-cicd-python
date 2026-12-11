"""
Lógica de negocio pura en Python para TaskFlow UCAB.
Separada de la generación HTML para validarla con pruebas unitarias (unittest).
"""

import re
import time


SEMVER_PATTERN = re.compile(r"^\d+\.\d+\.\d+$")


def is_valid_semver(version: str) -> bool:
    """Valida que la versión cumpla el formato X.Y.Z (SemVer)."""
    if not isinstance(version, str):
        return False
    return bool(SEMVER_PATTERN.match(version.strip()))


def create_task(title: str, category: str = "General") -> dict:
    """Crea una nueva tarea validando que el título no esté vacío."""
    clean_title = title.strip() if isinstance(title, str) else ""
    if not clean_title:
        raise ValueError("El título de la tarea no puede estar vacío.")

    clean_category = category.strip() if isinstance(category, str) and category.strip() else "General"
    return {
        "id": f"task-{int(time.time() * 1000)}",
        "title": clean_title,
        "category": clean_category,
        "completed": False,
    }


def toggle_task(tasks: list[dict], task_id: str) -> list[dict]:
    """Invierte el estado 'completed' de la tarea cuyo id coincida."""
    updated = []
    for task in tasks:
        if task.get("id") == task_id:
            updated.append({**task, "completed": not task.get("completed", False)})
        else:
            updated.append(dict(task))
    return updated


def calculate_progress(tasks: list[dict]) -> dict:
    """Calcula totales y porcentaje de avance del listado de tareas."""
    if not tasks:
        return {"total": 0, "completed": 0, "pending": 0, "percentage": 0}

    total = len(tasks)
    completed = sum(1 for task in tasks if task.get("completed"))
    pending = total - completed
    percentage = round((completed / total) * 100)
    return {
        "total": total,
        "completed": completed,
        "pending": pending,
        "percentage": percentage,
    }


def filter_tasks(tasks: list[dict], status: str = "all") -> list[dict]:
    """Filtra tareas por estado: 'completed', 'pending' o 'all'."""
    if status == "completed":
        return [task for task in tasks if task.get("completed")]
    if status == "pending":
        return [task for task in tasks if not task.get("completed")]
    return list(tasks)
