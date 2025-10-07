export const useDollarFetch = (url: string, options?: FetchOptions) => {
  return $fetch(url, {
    ...options,
    server: false,
    async onRequest ({ options }) {
      options.headers = {
        'x-nuxt-client': 'true'
      }
    }
  })
}