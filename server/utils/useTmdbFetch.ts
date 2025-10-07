import type { H3Event } from 'h3'
import { parseURL } from 'ufo'

export const useTmdbFetch = async (event: H3Event, url: string) => {
  const { API_URL, API_TOKEN } = useRuntimeConfig(event);

  const rawUrl = event.node.req.url || ''
  const query = parseURL(rawUrl).search ? Object.fromEntries(new URLSearchParams(parseURL(rawUrl).search)) : {}

  try {
    const data = await $fetch(url, {
      baseURL: API_URL,
      query,
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${API_TOKEN}`
      }
    });
    
    return data;
  } catch (error) {
    const status = error.response?.status || 500;
    const message = error.data?.status_message || 'Failed to fetch data from TMDb.';

    throw createError({
      statusCode: status,
      statusMessage: message,
    });
  }
}