from contextlib import asynccontextmanager

from fastapi import FastAPI

from .api import admin, catalogue, private
from .db import close_pool, create_pool


@asynccontextmanager
async def lifespan(app: FastAPI):
    await create_pool(app)
    yield
    await close_pool(app)


app = FastAPI(
    title='Native Plant Finder API',
    version='1.0.0',
    lifespan=lifespan,
)

app.include_router(catalogue.router, prefix='/api/v1')
app.include_router(private.router, prefix='/api/v1')
app.include_router(admin.router, prefix='/api/v1')


@app.get('/health')
async def health():
    return {'status': 'ok'}
