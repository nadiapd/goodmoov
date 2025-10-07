import { defineEventHandler, createError, setHeader, setResponseStatus } from 'h3'

export default defineEventHandler((event) => {
  const client = event.node.req.headers['x-nuxt-client']

  if (event.path.startsWith('/api/') && !client) {
    const accept = event.node.req.headers['accept'] || ''
    
    if (accept.includes('application/json')) {
      return {
        statusCode: 403,
        statusMessage: 'Forbidden',
        message: 'You do not have permission to access this resource directly.',
      }
    }
    
    throw createError({
      statusCode: 403,
      statusMessage: 'Forbidden',
      message: 'You do not have permission to access this resource directly.',
    })
  }
})
