<script setup>
const route = useRoute()
const router = useRouter()
const runtimeConfig = useRuntimeConfig()
const page = ref(1)
const totalPages = ref(1)
const genreId = route.params.id
const genreName = route.query.name
const isLoadingMore = ref(false)
const movies = ref([])

if (!genreId || isNaN(Number(genreId)) || !genreName) {
  throw showError({
    statusCode: 404,
    statusMessage: 'Genre Not Found'
  })
}

const hasMorePages = computed(() => page.value < totalPages.value)

const { data: moviesData, pending, error } = await useCustomFetch('/api/discover/movie', {
  query: {
    with_genres: genreId,
    page: page.value,
    language: 'id-ID'
  },
  key: `movies-by-genre-${genreId}`,
  transform: (data) => {
    if (!data || !data.results) {
      return { movies: [], total_pages: 1 }
    }

    totalPages.value = data.total_pages

    return {
      movies: data.results.map((movie) => ({
        id: movie.id,
        title: movie.title,
        poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        rating: movie.vote_average.toFixed(1),
        backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
        release_date: movie.release_date,
        year: new Date(movie.release_date).getFullYear()
      })),
      total_pages: data.total_pages
    }
  }
})

watchEffect(() => {
  if (moviesData.value?.movies) {
    movies.value = moviesData.value.movies
  }
})

const metaTitle = computed(() => {
  return `${genreName} - goodmoov`
})

const metaDescription = 'Discover and explore thousands of the latest movies and TV series from various genres. Get the best movie recommendations only at goodmoov.';
const metaImage = 'https://gmvbynad.vercel.app/images/image.png';

const metaUrl = computed(() => runtimeConfig.public.SITE_URL + route.fullPath);

useSeoMeta({
  title: metaTitle.value,
  description: metaDescription,
  ogTitle: metaTitle.value,
  ogDescription: metaDescription,
  ogImage: metaImage,
  ogUrl: metaUrl,
  twitterTitle: metaTitle.value,
  twitterDescription: metaDescription,
  twitterImage: metaImage,
  twitterCard: 'summary'
})

const loadMore = async () => {
  if (isLoadingMore.value || !hasMorePages.value) return

  isLoadingMore.value = true
  page.value++

  try {
    const newData = await useDollarFetch('/api/discover/movie', {
      params: {
        with_genres: genreId,
        page: page.value,
        language: 'id-ID'
      }
    })

    const newMovies = newData.results.map((movie) => ({
      id: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average.toFixed(1),
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      release_date: movie.release_date,
      year: new Date(movie.release_date).getFullYear()
    }))

    movies.value.push(...newMovies)
  } catch (err) {
    console.error('Gagal memuat lebih banyak film:', err)
    page.value--
  } finally {
    isLoadingMore.value = false
  }
}

const goBack = () => {
  if (window.history.state.back) router.back()
  else router.push('/')
}
</script>

<template>
  <div class="flex flex-col gap-6 text-white">
    <div class="flex flex-row justify-between items-center">
      <button
        @click="goBack"
        class="flex items-center justify-center w-10 h-10 p-2 cursor-pointer text-white hover:text-primary/50 hover:brightness-75 hover:drop-shadow-md">
        <icon-back class="w-full h-full" />
      </button>
      <div class="flex flex-col items-end text-right gap-1">
        <div class="bg-primary w-[40px] h-[2px]" />
        <h2 class="text-xl">{{ genreName }}</h2>
      </div>
    </div>

    <div v-if="pending && movies.length === 0" class="flex items-center animate-pulse opacity-0">
        Loading...
      </div>
    <div v-else-if="error">
      Gagal memuat film.
    </div>
    <div v-else-if="movies.length === 0">
      <p>Tidak ada film yang ditemukan untuk genre ini.</p>
    </div>

    <div v-else class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-5">
      <NuxtLink
        v-for="movie in movies"
        :key="movie.id"
        :to="`/movie/${movie.id}`"
        class="flex flex-col w-full md:min-w-[160px] gap-2 text-white group cursor-pointer">
        <div class="relative">
          <img
            :src="movie.poster"
            :alt="movie.title"
            class="w-full h-[225px] object-cover object-center group-hover:brightness-[0.75]" />
          <div
            class="flex items-center absolute bottom-0 right-0 bg-black/50 text-xs px-2.5 py-1">
            {{ movie.rating }}
          </div>
        </div>
        <div class="flex flex-col gap-0.5">
          <h3 class="truncate">{{ movie.title }}</h3>
          <p class="text-xs">{{ movie.year }}</p>
        </div>
      </NuxtLink>
    </div>

    <div class="flex w-full justify-center">
      <button
        v-if="hasMorePages && !pending"
        @click="loadMore"
        :disabled="isLoadingMore"
        class="text-center w-fit px-6 py-2 rounded bg-primary text-white hover:bg-primary/50 disabled:bg-gray-500 disabled:cursor-not-allowed">
        {{ isLoadingMore ? 'Loading...' : 'Load More' }}
      </button>
    </div>
  </div>
</template>
