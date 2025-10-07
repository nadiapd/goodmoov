<script setup>
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const trendingSliderConfig = {
  height: 200,
  itemsToShow: 3,
  gap: 3,
  mouseWheel: true,
  wrapAround: true,
}

const movieSliderConfig = {
  itemsToShow: 5,
  gap: 10,
  mouseWheel: true,
  wrapAround: true,
}

const metaTitle = 'goodmoov';
const metaDescription = 'Discover and explore thousands of the latest movies and TV series from various genres. Get the best movie recommendations only at goodmoov.';
const metaImage = 'https://gmvbynad.vercel.app/images/image.png';

const metaUrl = computed(() => runtimeConfig.public.SITE_URL + route.fullPath);

useSeoMeta({
  title: metaTitle,
  description: metaDescription,
  ogTitle: metaTitle,
  ogDescription: metaDescription,
  ogImage: metaImage,
  ogUrl: metaUrl,
  twitterTitle: metaTitle,
  twitterDescription: metaDescription,
  twitterImage: metaImage,
  twitterCard: 'summary_large_image'
});

const {
  data: trendingMovies,
  pending: isLoadingTrending,
  error: trendingError
} = await useCustomFetch('/api/trending/movie/day', {
  query: { page: 1, language: 'id-ID' },
  key: 'trending-movies',
  transform: (data) => {
    if (!data || !data.results) {
      return [];
    }
    return data.results.slice(0, 5).map(movie => ({
      id: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average.toFixed(1),
      popularity: movie.popularity.toFixed(0),
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      release_date: movie.release_date,
      year: new Date(movie.release_date).getFullYear()
    }));
  }
});

const {
  data: genres,
  pending: isLoadingGenres,
  error: genresError
} = await useCustomFetch('/api/genre/movie/list', {
  key: 'genres'
});

const {
  data: popularMovies,
  pending: isLoadingPopular,
  error: popularError
} = await useCustomFetch('/api/movie/popular', {
  query: { page: 1, language: 'id-ID' },
  key: 'popular-movies',
  transform: (data) => {
    if (!data || !data.results) {
      return [];
    }
    return data.results.map(movie => ({
      id: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average.toFixed(1),
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      release_date: movie.release_date,
      year: new Date(movie.release_date).getFullYear()
    }));
  }
});

const {
  data: latestMovies,
  pending: isLoadingLatest,
  error: latestMoviesError
} = await useCustomFetch('/api/movie/now_playing', {
  query: { page: 1, language: 'id-ID' },
  key: 'latest-movies',
  transform: (data) => {
    if (!data || !data.results) {
      return [];
    }
    return data.results.map(movie => ({
      id: movie.id,
      title: movie.title,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average.toFixed(1),
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      release_date: movie.release_date,
      year: new Date(movie.release_date).getFullYear()
    }));
  }
});
</script>

<template>
  <div class="flex flex-col gap-6 text-white">
    <section class="flex flex-col gap-6">
      <div v-if="isLoadingTrending" class="flex justify-center items-center min-h-[200px] md:min-h-[346px] animate-pulse opacity-0">
        Loading...
      </div>
      <div v-else-if="trendingError">
        Gagal memuat trending.
      </div>
      <Carousel v-else :items="trendingMovies" :peekRatio="0.1">
        <template #default="{ item, isActive }">
          <div :class="['relative w-full h-80 bg-gray-800 rounded-lg shadow-xl overflow-hidden',
            'transition-transform duration-300 ease-in-out',
            isActive ? 'scale-100' : 'scale-90 opacity-70']">
            <img :src="item.backdrop" :alt="item.title"
              class="absolute z-0 w-full h-full object-cover object-center brightness-[0.3] rounded-lg" />
            <div class="absolute inset-0 flex gap-4 items-end p-6 rounded-lg">
              <img :src="item.poster" :alt="item.title"
                class="hidden md:block h-full w-auto object-cover object-center group-hover:brightness-[0.75] drop-shadow-md rounded" />
              <div>
                <h3 class="text-white text-2xl font-bold mb-1">{{ item.title }}</h3>
                <p class="text-gray-300 text-sm">{{ item.year }} - Rating: {{ item.rating }}</p>
              </div>
            </div>
          </div>
        </template>
      </Carousel>
    </section>
    <section class="min-h-[48px] mt-3">
      <div v-if="isLoadingGenres" class="flex justify-center items-center min-h-[64px] animate-pulse opacity-0">
        ...
      </div>
      <div v-else-if="genresError">
        Gagal memuat genre.
      </div>
      <ul v-else class="flex flex-row items-center overflow-x-auto gap-4">
        <li v-for="item in genres.genres" :key="item.id">
          <NuxtLink :to="{ path: `/genre/${item.id}`, query: { name: item.name } }"
            class="mb-4 flex justify-end items-end pl-8 pr-2 pt-4 pb-2 h-[48px] bg-[#543B85] text-white cursor-pointer rounded text-sm whitespace-nowrap hover:bg-primary">
            {{ item.name }}</NuxtLink>
        </li>
      </ul>
    </section>
    <section class="flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <div class="bg-primary w-[40px] h-[2px]" />
        <h2>Popular</h2>
      </div>
      <div v-if="isLoadingPopular" class="flex justify-center items-center min-h-[275px] animate-pulse opacity-0">
        Loading...
      </div>
      <div v-else-if="popularError">
        Gagal memuat film populer.
      </div>
      <Slider v-else :items="popularMovies">
        <template #default="{ item }">
          <NuxtLink :to="`/movie/${item.id}`" class="flex flex-col w-[160px] gap-2 text-white group cursor-pointer">
            <div class="relative">
              <img :src="item.poster" :alt="item.title"
                class="w-full h-[225px] object-cover object-center group-hover:brightness-[0.75]" />
              <div class="flex items-center absolute bottom-0 right-0 bg-black/50 text-xs px-2.5 py-1">
                {{ item.rating }}
              </div>
            </div>
            <div class="flex flex-col gap-0.5">
              <h3 class="truncate">{{ item.title }}</h3>
              <p class="text-xs">{{ item.year }}</p>
            </div>
          </NuxtLink>
        </template>
      </Slider>
    </section>
    <section class="flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <div class="bg-primary w-[40px] h-[2px]" />
        <h2>Latest</h2>
      </div>
      <div v-if="isLoadingLatest" class="flex justify-center items-center min-h-[275px] animate-pulse opacity-0">
        Loading...
      </div>
      <div v-else-if="latestMoviesError">
        Gagal memuat film terbaru.
      </div>
      <Slider v-else :items="latestMovies">
        <template #default="{ item }">
          <NuxtLink :to="`/movie/${item.id}`" class="flex flex-col w-[160px] gap-2 text-white group cursor-pointer">
            <div class="relative">
              <img :src="item.poster" :alt="item.title"
                class="w-full h-[225px] object-cover object-center group-hover:brightness-[0.75]" />
              <div class="flex items-center absolute bottom-0 right-0 bg-black/50 text-xs px-2.5 py-1">
                {{ item.rating }}
              </div>
            </div>
            <div class="flex flex-col gap-0.5">
              <h3 class="truncate">{{ item.title }}</h3>
              <p class="text-xs">{{ item.year }}</p>
            </div>
          </NuxtLink>
        </template>
      </Slider>
    </section>
  </div>
</template>