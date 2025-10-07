<script setup>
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
      <div v-if="isLoadingTrending" class="animate-pulse">
        Loading trending...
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
      <div v-if="isLoadingGenres" class="animate-pulse">
        Loading genre...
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
      <div v-if="isLoadingPopular">
        Mencari film populer...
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
      <div v-if="isLoadingLatest">
        Mencari film terbaru... ⏳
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


<style>
.carousel__pagination {
  bottom: -24px;
}

.carousel__pagination-button {
  width: 10px;
  height: 10px;
  padding: 0;
  border-radius: 50%;
  background-color: #d1d5db;
  border: 2px solid transparent;
  transition: all 0.3s ease-in-out;
}

.carousel__pagination-button:not(.carousel__pagination-button--active):hover {
  border-color: #8b5cf6;
  background-color: #d1d5db;
}

.carousel__pagination-button--active {
  width: 32px;
  border-radius: 9999px;
  background-color: #8b5cf6;
  border-color: transparent;
}

.carousel__pagination-button--active:hover {
  background-color: #8b5cf6;
}

.carousel__track {
  transform-style: preserve-3d;
}

.carousel__slide--sliding {
  transition:
    opacity var(--carousel-transition),
    transform var(--carousel-transition);
}

.carousel.is-dragging .carousel__slide {
  transition:
    opacity var(--carousel-transition),
    transform var(--carousel-transition);
}

.carousel__slide {
  opacity: var(--carousel-opacity-inactive);
  transform: translateX(10px) rotateY(-12deg) scale(0.9);
}

.carousel__slide--prev {
  opacity: var(--carousel-opacity-near);
  transform: rotateY(-10deg) scale(0.85);
}

.carousel__slide--active {
  opacity: var(--carousel-opacity-active);
  transform: rotateY(0) scale(1);
}

.carousel__slide--next {
  opacity: var(--carousel-opacity-near);
  transform: rotateY(10deg) scale(0.85);
}

.carousel__slide--next~.carousel__slide {
  opacity: var(--carousel-opacity-inactive);
  transform: translateX(-10px) rotateY(12deg) scale(0.9);
}
</style>