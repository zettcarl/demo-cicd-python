"""
Script de compilación y generación del artefacto estático en dist/.
Ejecuta validaciones, procesa los datos iniciales en Python e inyecta
metadatos del build (versión, commit SHA, número de ejecución y fecha UTC).
"""

from datetime import datetime, timezone
import html
import json
import os
from pathlib import Path
import platform
import shutil

from app.config import APP_NAME, APP_VERSION, COURSE_NAME, INITIAL_TASKS, RELEASE_BANNER
from app.task_logic import calculate_progress, is_valid_semver

DIST_DIR = Path("dist")


def render_html(build_info: dict) -> str:
    """Genera el HTML autocontenido listo para publicar en GitHub Pages."""
    tasks_json = json.dumps(INITIAL_TASKS, ensure_ascii=False)
    progress = calculate_progress(INITIAL_TASKS)
    meta_label = (
        f"Python {build_info['python_version']} · Build #{build_info['run_number']} · "
        f"Commit {build_info['commit_sha']} · {build_info['built_at']}"
    )

    return f"""<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{html.escape(APP_NAME)} — Demo CI/CD con Python y GitHub Actions</title>
    <style>
      :root {{
        --bg: #f1f5f9; --surface: #ffffff; --navy: #0f172a;
        --blue: #2563eb; --green: #16a34a; --amber: #d97706;
        --muted: #64748b; --border: #e2e8f0;
      }}
      * {{ box-sizing: border-box; margin: 0; padding: 0; }}
      body {{
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
        background: var(--bg); color: var(--navy); line-height: 1.5; padding: 2rem 1rem;
      }}
      .container {{ max-width: 780px; margin: 0 auto; display: grid; gap: 1.25rem; }}
      .hero {{
        background: linear-gradient(135deg, #0f172a, #1d4ed8); color: #fff;
        padding: 1.75rem 2rem; border-radius: 16px; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.14);
      }}
      .hero-top {{ display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.75rem; }}
      .pill {{ font-size: 0.85rem; background: rgba(255, 255, 255, 0.14); padding: 0.25rem 0.75rem; border-radius: 999px; }}
      .badge {{ font-weight: 700; font-size: 0.9rem; background: #22c55e; color: #052e16; padding: 0.25rem 0.85rem; border-radius: 999px; }}
      .hero h1 {{ font-size: 2rem; margin-bottom: 0.35rem; }}
      .subtitle {{ color: #dbeafe; font-size: 1rem; }}
      .stats-grid {{ display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }}
      .stat-card {{ background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 1rem 1.25rem; display: flex; flex-direction: column; }}
      .stat-label {{ font-size: 0.85rem; color: var(--muted); }}
      .stat-value {{ font-size: 1.75rem; color: var(--navy); }}
      .stat-done .stat-value {{ color: var(--green); }}
      .stat-pending .stat-value {{ color: var(--amber); }}
      .card {{ background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 1.5rem; display: grid; gap: 1rem; }}
      .progress-header {{ display: flex; justify-content: space-between; font-size: 0.95rem; }}
      .progress-track {{ height: 10px; background: #e2e8f0; border-radius: 999px; overflow: hidden; }}
      .progress-fill {{ height: 100%; width: {progress['percentage']}%; background: linear-gradient(90deg, #2563eb, #16a34a); transition: width 0.25s ease; }}
      .task-form {{ display: grid; grid-template-columns: 1fr auto auto; gap: 0.5rem; }}
      .task-form input, .task-form select {{ padding: 0.65rem 0.85rem; border: 1px solid var(--border); border-radius: 8px; font-size: 0.95rem; }}
      .task-form button {{ background: var(--blue); color: #fff; border: none; border-radius: 8px; padding: 0.65rem 1.15rem; font-weight: 600; cursor: pointer; }}
      .filters {{ display: flex; gap: 0.5rem; }}
      .filter-btn {{ padding: 0.4rem 0.85rem; border-radius: 999px; border: 1px solid var(--border); background: #f8fafc; cursor: pointer; font-size: 0.88rem; }}
      .filter-btn.active {{ background: var(--navy); color: #fff; border-color: var(--navy); }}
      .task-list {{ list-style: none; display: grid; gap: 0.55rem; }}
      .task-item {{ display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0.9rem; border: 1px solid var(--border); border-radius: 10px; gap: 0.75rem; }}
      .task-item.is-done {{ background: #f0fdf4; border-color: #bbf7d0; }}
      .task-item.is-done .task-title {{ text-decoration: line-through; color: var(--muted); }}
      .task-label {{ display: flex; align-items: center; gap: 0.65rem; cursor: pointer; }}
      .task-tag {{ font-size: 0.75rem; font-weight: 600; padding: 0.2rem 0.6rem; border-radius: 6px; background: #eff6ff; color: #1d4ed8; }}
      .footer {{ text-align: center; color: var(--muted); font-size: 0.85rem; display: grid; gap: 0.25rem; }}
      .build-meta {{ font-family: Consolas, monospace; font-size: 0.8rem; color: #334155; }}
      @media (max-width: 600px) {{ .task-form {{ grid-template-columns: 1fr; }} }}
    </style>
  </head>
  <body>
    <main class="container">
      <header class="hero">
        <div class="hero-top">
          <span class="pill">UCAB · {html.escape(COURSE_NAME)} · Python</span>
          <span id="version-badge" class="badge">v{html.escape(APP_VERSION)}</span>
        </div>
        <h1>{html.escape(APP_NAME)}</h1>
        <p id="release-banner" class="subtitle">{html.escape(RELEASE_BANNER)}</p>
      </header>

      <section class="stats-grid" aria-label="Resumen de tareas">
        <article class="stat-card"><span class="stat-label">Total</span><strong id="stat-total" class="stat-value">{progress['total']}</strong></article>
        <article class="stat-card stat-done"><span class="stat-label">Completadas</span><strong id="stat-completed" class="stat-value">{progress['completed']}</strong></article>
        <article class="stat-card stat-pending"><span class="stat-label">Pendientes</span><strong id="stat-pending" class="stat-value">{progress['pending']}</strong></article>
      </section>

      <section class="card">
        <div class="progress-header">
          <span>Avance del Pipeline</span>
          <strong id="progress-label">{progress['percentage']}% completado</strong>
        </div>
        <div class="progress-track"><div id="progress-bar-fill" class="progress-fill"></div></div>

        <form id="task-form" class="task-form">
          <input id="task-input" type="text" placeholder="Agregar nueva tarea del proyecto..." required />
          <select id="task-category" aria-label="Categoría">
            <option value="CI">CI</option>
            <option value="CD">CD</option>
            <option value="Workflow">Workflow</option>
            <option value="General">General</option>
          </select>
          <button type="submit">Agregar</button>
        </form>

        <div class="filters" role="group" aria-label="Filtros">
          <button class="filter-btn active" data-filter="all" type="button">Todas</button>
          <button class="filter-btn" data-filter="pending" type="button">Pendientes</button>
          <button class="filter-btn" data-filter="completed" type="button">Completadas</button>
        </div>

        <ul id="task-list" class="task-list"></ul>
      </section>

      <footer class="footer">
        <p>Grupo 3: Carlos Zahalka &amp; Dylan Hernández · Prof. Joselito De Sousa</p>
        <p id="build-meta" class="build-meta">{html.escape(meta_label)}</p>
      </footer>
    </main>

    <script>
      let tasks = {tasks_json};
      let currentFilter = "all";

      function render() {{
        const total = tasks.length;
        const completed = tasks.filter((t) => t.completed).length;
        const pending = total - completed;
        const pct = total ? Math.round((completed / total) * 100) : 0;

        document.getElementById("stat-total").textContent = total;
        document.getElementById("stat-completed").textContent = completed;
        document.getElementById("stat-pending").textContent = pending;
        document.getElementById("progress-label").textContent = pct + "% completado";
        document.getElementById("progress-bar-fill").style.width = pct + "%";

        const list = document.getElementById("task-list");
        list.innerHTML = "";
        const visible = tasks.filter((t) =>
          currentFilter === "completed" ? t.completed : currentFilter === "pending" ? !t.completed : true
        );
        for (const task of visible) {{
          const li = document.createElement("li");
          li.className = "task-item" + (task.completed ? " is-done" : "");
          const label = document.createElement("label");
          label.className = "task-label";
          const cb = document.createElement("input");
          cb.type = "checkbox";
          cb.checked = task.completed;
          cb.addEventListener("change", () => {{
            task.completed = !task.completed;
            render();
          }});
          const span = document.createElement("span");
          span.className = "task-title";
          span.textContent = task.title;
          const tag = document.createElement("span");
          tag.className = "task-tag";
          tag.textContent = task.category;
          label.append(cb, span);
          li.append(label, tag);
          list.appendChild(li);
        }}
      }}

      document.getElementById("task-form").addEventListener("submit", (e) => {{
        e.preventDefault();
        const input = document.getElementById("task-input");
        const title = input.value.trim();
        if (!title) return;
        tasks.unshift({{
          id: "task-" + Date.now(),
          title,
          category: document.getElementById("task-category").value,
          completed: false
        }});
        input.value = "";
        render();
      }});

      document.querySelectorAll(".filter-btn").forEach((btn) => {{
        btn.addEventListener("click", () => {{
          document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          currentFilter = btn.dataset.filter;
          render();
        }});
      }});

      render();
    </script>
  </body>
</html>
"""


def build() -> dict:
    """Compila el proyecto y genera el artefacto en ./dist/."""
    if not is_valid_semver(APP_VERSION):
        raise ValueError(f"Versión inválida en app/config.py: {APP_VERSION!r}")

    if DIST_DIR.exists():
        shutil.rmtree(DIST_DIR)
    DIST_DIR.mkdir(parents=True, exist_ok=True)

    commit_sha = os.environ.get("GITHUB_SHA", "local-dev")[:7]
    run_number = os.environ.get("GITHUB_RUN_NUMBER", "local")
    built_at = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    build_info = {
        "app_name": APP_NAME,
        "version": APP_VERSION,
        "python_version": platform.python_version(),
        "commit_sha": commit_sha,
        "run_number": run_number,
        "built_at": built_at,
        "initial_progress": calculate_progress(INITIAL_TASKS),
    }

    (DIST_DIR / "index.html").write_text(render_html(build_info), encoding="utf-8")
    (DIST_DIR / "build-info.json").write_text(
        json.dumps(build_info, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print(f"[BUILD OK] Artefacto generado en ./{DIST_DIR}/")
    print(
        f"           Python {build_info['python_version']} | Versión: v{APP_VERSION} | "
        f"Commit: {commit_sha} | Run: #{run_number}"
    )
    return build_info


if __name__ == "__main__":
    build()
