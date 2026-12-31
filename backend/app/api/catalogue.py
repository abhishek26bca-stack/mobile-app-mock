from uuid import UUID

from fastapi import APIRouter, HTTPException, Query, Request

router = APIRouter(prefix='/catalogue', tags=['catalogue'])


@router.get('/plants')
async def list_plants(
    request: Request,
    search: str | None = None,
    sunlight: list[str] | None = Query(default=None),
    soil: list[str] | None = Query(default=None),
    water: list[str] | None = Query(default=None),
    environment: list[str] | None = Query(default=None),
):
    conditions = []
    params: list[object] = []
    if search:
        params.append(f'%{search.lower()}%')
        conditions.append(f'(lower(p.common_name) like ${len(params)} or lower(p.scientific_name) like ${len(params)})')
    for column, values in [('c.sunlight', sunlight), ('c.soil', soil), ('c.water', water), ('c.environment', environment)]:
        if values:
            params.append(values)
            conditions.append(f'{column} = any(${len(params)}::text[])')
    where = f"where {' and '.join(conditions)}" if conditions else ''
    rows = await request.app.state.pool.fetch(
        f'''
        select p.*, to_jsonb(c) as condition
        from public.plants p
        left join public.plant_conditions c on c.plant_id = p.id
        {where}
        order by p.common_name
        ''',
        *params,
    )
    return [dict(row) for row in rows]


@router.get('/plants/{plant_id}')
async def plant_details(request: Request, plant_id: UUID):
    row = await request.app.state.pool.fetchrow(
        '''
        select p.*, to_jsonb(c) as condition
        from public.plants p
        left join public.plant_conditions c on c.plant_id = p.id
        where p.id = $1
        ''',
        plant_id,
    )
    if not row:
        raise HTTPException(status_code=404, detail='Plant not found')
    return dict(row)
