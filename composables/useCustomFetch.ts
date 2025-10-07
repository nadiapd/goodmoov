export const useCustomFetch = (url: string, options?: FetchOptions) => {
  return useFetch(url, {
    ...options,
    server: false,
    async onRequest ({ options }) {
      options.headers = {
        'x-nuxt-client': 'true'
      }
    }
  })
}