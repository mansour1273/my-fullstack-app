from logging.config import fileConfig
import sys
import os

from sqlalchemy import engine_from_config
from sqlalchemy import pool
from alembic import context

# اضافه کردن مسیر پروژه برای پیدا کردن مدل‌ها
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

# import مدل‌ها و Base
from models import Base
from database import DATABASE_URL

# این متادیتا برای autogenerate استفاده می‌شود
target_metadata = Base.metadata

# تنظیمات Alembic
config = context.config
fileConfig(config.config_file_name)

# استفاده از URL دیتابیس پروژه
config.set_main_option("sqlalchemy.url", DATABASE_URL)


def run_migrations_offline():
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    """Run migrations in 'online' mode."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
