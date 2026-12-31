from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request

from ..core.security import current_user
from ..schemas import NoteCreate, NoteUpdate

router = APIRouter(prefix='/me', tags=['private'])


@router.get('/favourites')
async def list_favourites(request: Request, user: dict = Depends(current_user)):
    rows = await request.app.state.pool.fetch(
        'select p.* from public.favourites f join public.plants p on p.id = f.plant_id where f.user_id = $1 order by f.created_at desc',
        UUID(user['sub']),
    )
    return [dict(row) for row in rows]


@router.post('/favourites/{plant_id}', status_code=201)
async def add_favourite(request: Request, plant_id: UUID, user: dict = Depends(current_user)):
    await request.app.state.pool.execute(
        'insert into public.favourites (user_id, plant_id) values ($1, $2) on conflict do nothing',
        UUID(user['sub']),
        plant_id,
    )
    return {'status': 'saved'}


@router.delete('/favourites/{plant_id}')
async def remove_favourite(request: Request, plant_id: UUID, user: dict = Depends(current_user)):
    await request.app.state.pool.execute(
        'delete from public.favourites where user_id = $1 and plant_id = $2',
        UUID(user['sub']),
        plant_id,
    )
    return {'status': 'removed'}


@router.get('/notes')
async def list_notes(request: Request, user: dict = Depends(current_user)):
    rows = await request.app.state.pool.fetch(
        'select * from public.personal_notes where user_id = $1 order by updated_at desc',
        UUID(user['sub']),
    )
    return [dict(row) for row in rows]


@router.post('/notes', status_code=201)
async def create_note(payload: NoteCreate, request: Request, user: dict = Depends(current_user)):
    row = await request.app.state.pool.fetchrow(
        'insert into public.personal_notes (user_id, plant_id, body) values ($1, $2, $3) returning *',
        UUID(user['sub']),
        payload.plant_id,
        payload.body,
    )
    return dict(row)


@router.patch('/notes/{note_id}')
async def update_note(note_id: UUID, payload: NoteUpdate, request: Request, user: dict = Depends(current_user)):
    row = await request.app.state.pool.fetchrow(
        'update public.personal_notes set body = $1, updated_at = now() where id = $2 and user_id = $3 returning *',
        payload.body,
        note_id,
        UUID(user['sub']),
    )
    if not row:
        raise HTTPException(status_code=404, detail='Note not found')
    return dict(row)


@router.delete('/notes/{note_id}')
async def delete_note(note_id: UUID, request: Request, user: dict = Depends(current_user)):
    result = await request.app.state.pool.execute(
        'delete from public.personal_notes where id = $1 and user_id = $2',
        note_id,
        UUID(user['sub']),
    )
    if result == 'DELETE 0':
        raise HTTPException(status_code=404, detail='Note not found')
    return {'status': 'deleted'}
