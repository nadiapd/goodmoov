<script setup>

const movieSliderConfig = {
  itemsToShow: 5,
  gap: 10,
}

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
    <section class="genres-section min-h-[48px] ">
      <div v-if="isLoadingGenres" class="animate-pulse">
        Loading genre...
      </div>
      <div v-else-if="genresError">
        Gagal memuat genre.
      </div>
      <ul v-else class="flex flex-row items-center overflow-x-auto gap-4">
        <li v-for="item in genres.genres" :key="item.id">
          <NuxtLink :to="{ path: `/genre/${item.id}`, query: { name: item.name } }" class="mb-4 flex justify-end items-end pl-8 pr-2 pt-4 pb-2 h-[48px] bg-[#543B85] text-white cursor-pointer rounded text-sm whitespace-nowrap hover:bg-primary">{{ item.name }}</NuxtLink>
        </li>
      </ul>
    </section>

    <section class="popular-section flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <div class="bg-primary w-[40px] h-[2px]"/>
        <h2>Popular</h2>
      </div>
      <div v-if="isLoadingPopular">
        Mencari film populer...
      </div>
      <div v-else-if="popularError">
        Gagal memuat film populer.
      </div>
      <Carousel v-else v-bind="movieSliderConfig" :wrap-around="true">
        <Slide v-for="movie in popularMovies" :key="movie.id" class="!w-40">
          <NuxtLink :to="`/movie/${movie.id}`" class="flex flex-col w-[160px] gap-2 text-white group cursor-pointer">
            <div class="relative">
              <img :src="movie.poster" :alt="movie.title"
                class="w-full h-[225px] object-cover object-center group-hover:brightness-[0.75]" />
              <div class="flex items-center absolute bottom-0 right-0 bg-black/50 text-xs px-2.5 py-1">
                {{ movie.rating }}
              </div>
            </div>
            <div class="flex flex-col gap-0.5">
              <h3 class="truncate">{{ movie.title }}</h3>
              <p class="text-xs">{{ movie.year }}</p>
            </div>
          </NuxtLink>
        </Slide>
        <template #addons>
          <Navigation />
        </template>
      </Carousel>
    </section>
    <section class="new-movies-section flex flex-col gap-6">
      <div class="flex flex-col gap-1">
        <div class="bg-primary w-[40px] h-[2px]"/>
        <h2>Latest</h2>
      </div>
      <div v-if="isLoadingLatest">
        Mencari film terbaru... ⏳
      </div>
      <div v-else-if="latestMoviesError">
        Gagal memuat film terbaru.
      </div>
      <Carousel v-else v-bind="movieSliderConfig" :wrap-around="true">
        <Slide v-for="movie in latestMovies" :key="movie.id" class="!w-40">
          <NuxtLink :to="`/movie/${movie.id}`" class="flex flex-col w-[160px] gap-2 text-white group cursor-pointer">
            <div class="relative">
              <img :src="movie.poster" :alt="movie.title"
                class="w-full h-[225px] object-cover object-center group-hover:brightness-[0.75]" />
              <div class="flex items-center absolute bottom-0 right-0 bg-black/50 text-xs px-2.5 py-1">
                {{ movie.rating }}
              </div>
            </div>
            <div class="flex flex-col gap-0.5">
              <h3 class="truncate">{{ movie.title }}</h3>
              <p class="text-xs">{{ movie.year }}</p>
            </div>
          </NuxtLink>
        </Slide>
        <template #addons>
          <Navigation />
        </template>
      </Carousel>
    </section>
  </div>
</template>