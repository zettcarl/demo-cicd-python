"""Pruebas unitarias automatizadas (CI) usando unittest nativo de Python 3.12."""

import unittest

from app.config import APP_VERSION
from app.task_logic import (
    calculate_progress,
    create_task,
    filter_tasks,
    is_valid_semver,
    toggle_task,
)


class TestTaskFlowLogic(unittest.TestCase):
    def test_app_version_cumple_formato_semver(self):
        self.assertTrue(is_valid_semver(APP_VERSION))
        self.assertFalse(is_valid_semver("v1.0"))

    def test_create_task_valida_y_rechaza_titulo_vacio(self):
        task = create_task("Configurar workflow YAML", "CI")
        self.assertEqual(task["title"], "Configurar workflow YAML")
        self.assertEqual(task["category"], "CI")
        self.assertFalse(task["completed"])

        with self.assertRaises(ValueError):
            create_task("   ")

    def test_toggle_task_invierte_estado(self):
        sample = [
            {"id": "1", "title": "Probar CI", "completed": False},
            {"id": "2", "title": "Desplegar CD", "completed": True},
        ]
        updated = toggle_task(sample, "1")
        self.assertTrue(updated[0]["completed"])
        self.assertTrue(updated[1]["completed"])

    def test_calculate_progress_calcula_totales_y_porcentaje(self):
        self.assertEqual(
            calculate_progress([]),
            {"total": 0, "completed": 0, "pending": 0, "percentage": 0},
        )
        sample = [
            {"id": "1", "completed": True},
            {"id": "2", "completed": True},
            {"id": "3", "completed": False},
            {"id": "4", "completed": False},
        ]
        self.assertEqual(
            calculate_progress(sample),
            {"total": 4, "completed": 2, "pending": 2, "percentage": 50},
        )

    def test_filter_tasks_filtra_por_estado(self):
        tasks = [
            {"id": "1", "completed": True},
            {"id": "2", "completed": False},
        ]
        self.assertEqual(len(filter_tasks(tasks, "completed")), 1)
        self.assertEqual(len(filter_tasks(tasks, "pending")), 1)
        self.assertEqual(len(filter_tasks(tasks, "all")), 2)


if __name__ == "__main__":
    unittest.main()
