import asyncpg
from fastapi import Request


async def create_pool(app: object) -> None:
    from .core.config import settings

    app.state.pool = await asyncpg.create_pool(settings.database_url, min_size=1, max_size=5)


async def close_pool(app: object) -> None:
    await app.state.pool.close()


def pool(request: Request) -> asyncpg.Pool:
    return request.app.state.pool
