export default defineEventHandler(async (event) => {
  const path = event.context.params?.slug;

  if (!path) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No trending path specified.'
    });
  }

  return useTmdbFetch(event, `trending/${path}`);
});