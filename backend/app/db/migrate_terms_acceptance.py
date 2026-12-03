"""Migración idempotente y transaccional de la prueba de aceptación legal.

Añade a la tabla ``users`` las columnas ``terms_accepted_at`` (fecha y hora de
la aceptación) y ``terms_version`` (versión de los Términos y la Política de
Privacidad aceptada). Sigue el mismo patrón que ``migrate_password_security``:
el proyecto no usa Alembic y ``create_all`` no modifica tablas existentes.

Garantías:

- **Idempotente**: solo añade las columnas que falten; una segunda ejecución no
  hace nada. Si la tabla ``users`` no existe aún, no hay nada que migrar.
- **Transaccional**: los ``ALTER TABLE`` ocurren dentro de ``engine.begin()``; si
  algo falla se hace ROLLBACK.
- **Sin pérdida de filas**: las columnas nacen ``NULL``. Los usuarios creados
  antes de este cambio no tienen prueba de aceptación registrada (NULL), lo que
  refleja la realidad: se registraron antes de que existiera la casilla.
"""
from __future__ import annotations

from sqlalchemy import inspect, text
from sqlalchemy.engine import Engine

from app.db.database import engine as default_engine

TABLE_NAME = "users"
COLUMNS = {
    "terms_accepted_at": "DATETIME NULL",
    "terms_version": "VARCHAR(20) NULL",
}


def migrate(engine: Engine | None = None) -> list[str]:
    """Añade las columnas de aceptación legal a ``users`` si faltan.

    Returns:
        Lista con los nombres de las columnas añadidas en esta ejecución (vacía
        si no hubo nada que hacer).
    """
    engine = engine or default_engine
    added: list[str] = []

    with engine.begin() as connection:
        inspector = inspect(connection)
        if not inspector.has_table(TABLE_NAME):
            return added
        existing = {col["name"] for col in inspector.get_columns(TABLE_NAME)}
        for name, definition in COLUMNS.items():
            if name not in existing:
                connection.execute(
                    text(f"ALTER TABLE {TABLE_NAME} ADD COLUMN {name} {definition}")
                )
                added.append(name)

    return added


if __name__ == "__main__":
    columns = migrate()
    print(
        f"Columnas añadidas: {', '.join(columns)}."
        if columns
        else "Nada que migrar (las columnas ya existen o no hay tabla 'users')."
    )
