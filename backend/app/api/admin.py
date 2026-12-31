from fastapi import APIRouter, Depends, HTTPException, Request

from ..core.security import current_user

router = APIRouter(prefix='/admin', tags=['admin'])


async def require_admin(request: Request, user: dict = Depends(current_user)) -> dict:
    role = await request.app.state.pool.fetchval(
        'select role from public.profiles where id = $1',
        user['sub'],
    )
    if role != 'admin':
        raise HTTPException(status_code=403, detail='Administrator role required')
    return user


@router.post('/plants', status_code=201)
async def create_plant(payload: dict, request: Request, user: dict = Depends(require_admin)):
    required = {'common_name', 'scientific_name', 'description'}
    if not required.issubset(payload):
        raise HTTPException(status_code=422, detail='Missing required plant fields')
    row = await request.app.state.pool.fetchrow(
        '''
        insert into public.plants (common_name, scientific_name, description, image_url)
        values ($1, $2, $3, $4)
        returning *
        ''',
        payload['common_name'],
        payload['scientific_name'],
        payload['description'],
        payload.get('image_url'),
    )
    return dict(row)
