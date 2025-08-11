import { supabase } from "./supabase"

export async function getBlockedUserIds(userId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('user_blocks')
    .select('blocked_id')
    .eq('blocker_id', userId)

  return error ? [] : data.map(item => item.blocked_id)
}

export async function checkIsBlocked(blockerId: string, blockedId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from('user_blocks')
    .select()
    .eq('blocker_id', blockerId)
    .eq('blocked_id', blockedId)
    .single()

  return !!data && !error
}