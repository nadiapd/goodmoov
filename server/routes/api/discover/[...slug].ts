export default defineEventHandler(async (event) => {
  const path = event.context.params?.slug;

  if (!path) {
    throw createError({
      statusCode: 400,
      statusMessage: 'No discover path specified.'
    });
  }

  return useTmdbFetch(event, `discover/${path}`);
});