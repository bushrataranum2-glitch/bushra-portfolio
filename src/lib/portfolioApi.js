import { supabase } from './supabaseClient'

const unavailable = (error) => {
  const status = error?.status ?? error?.statusCode
  return error instanceof TypeError || status === 0 || status === 408 || status >= 500
}

const client = () => {
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}

export const isServiceUnavailable = unavailable
export const mediaUrl = (bucket, path) => path && supabase ? supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl : path || ''

export const listPublished = async (table) => {
  const { data, error } = await client().from(table).select('*').eq('is_published', true).order('sort_order')
  if (error) throw error
  return data || []
}

export const listAll = async (table) => {
  const { data, error } = await client().from(table).select('*').order('sort_order')
  if (error) throw error
  return data || []
}

export const saveItem = async (table, values, id) => {
  const query = id ? client().from(table).update(values).eq('id', id).select().single() : client().from(table).insert(values).select().single()
  const { data, error } = await query
  if (error) throw error
  return data
}

export const deleteItem = async (table, id) => {
  const { error } = await client().from(table).delete().eq('id', id)
  if (error) throw error
}

export const uploadMedia = async (bucket, file, userId, entityId) => {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-')
  const path = `${userId}/${entityId || crypto.randomUUID()}/${Date.now()}-${safeName}`
  const { error } = await client().storage.from(bucket).upload(path, file, { upsert: false })
  if (error) throw error
  return path
}

export const removeMedia = async (bucket, path) => {
  if (!path) return
  const { error } = await client().storage.from(bucket).remove([path])
  if (error) throw error
}
