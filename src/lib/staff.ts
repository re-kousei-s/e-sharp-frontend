import { apiFetch } from './api'

/**
 * フロアのスタッフ人数を変更する (混雑区分は、サーバーが判定し直す)
 * PUT /floors/{floorId}/staff-count
 */
export async function changeStaffCount(floorId: string, staffCount: number): Promise<void> {
  await apiFetch(`/floors/${floorId}/staff-count`, {
    method: 'PUT',
    json: { staffCount },
  })
}
