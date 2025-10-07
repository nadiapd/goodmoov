export default defineEventHandler(async (event) => {
  const excludedPaths = ['/console'] 
  const path = event.node.req.url
  if (excludedPaths.some(excludedPath => path?.startsWith(excludedPath))) {
    return
  }
  // Ensure only applied in STAGING environment
  if (process.env.NUXT_ENV !== 'staging') return

  const authHeader = getHeader(event, 'authorization')

  if (!authHeader || !authHeader.startsWith('Basic ')) {
    setResponseHeaders(event, {
      'WWW-Authenticate': 'Basic realm="Protected Area"'
    })
    // throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
    await sendRedirect(event, '/console?status=401', 401)
  }

  // Decode Basic Auth (Base64)
  const credentials = Buffer.from(authHeader.split(' ')[1], 'base64').toString('utf-8').split(':')
  const username = credentials[0]
  const password = credentials[1]

  // Check username and password from environment variables
  if (username !== process.env.BASIC_AUTH_USER || password !== process.env.BASIC_AUTH_PASS) {
    // throw createError({ statusCode: 401, statusMessage: 'Unauthorized', fatal: true })
    await sendRedirect(event, '/console?status=401', 401)
  }
})
