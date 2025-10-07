<script setup>
const route = useRoute();
const router = useRouter();
const runtimeConfig = useRuntimeConfig()
const movieId = route.params.id;
const movieSliderConfig = {
    itemsToShow: 5,
    gap: 10,
}

if (!movieId || isNaN(Number(movieId))) {
    throw showError(
        {
            statusCode: 404,
            statusMessage: 'Movie Not Found'
        });
}

const { data: movie, pending, error } = await useAsyncData(
    `movie-data-${movieId}`,
    async () => {
        const customOptions = {
            server: false,
            headers: {
                'x-nuxt-client': 'true'
            }
        };
        const [details, credits, recommendations] = await Promise.all([
            $fetch(`/api/movie/${movieId}`, customOptions),
            $fetch(`/api/movie/${movieId}/credits`, customOptions),
            $fetch(`/api/movie/${movieId}/recommendations`, customOptions)
        ]);

        return {
            id: details.id,
            title: details.title,
            overview: details.overview,
            poster: `https://image.tmdb.org/t/p/w500${details.poster_path}`,
            backdrop: `https://image.tmdb.org/t/p/original${details.backdrop_path}`,
            releaseDate: details.release_date,
            year: details.release_date ? new Date(details.release_date).getFullYear() : '',
            vote: details.vote_average ? details.vote_average.toFixed(1) : 'N/A',
            genres: details.genres || [],
            runtime: details.runtime,
            cast: credits.cast ? credits.cast.slice(0, 10) : [],
            recommendations: recommendations.results
                ? recommendations.results.slice(0, 8).map(rec => ({
                    id: rec.id,
                    title: rec.title,
                    poster: `https://image.tmdb.org/t/p/w342${rec.poster_path}`,
                    rating: rec.vote_average.toFixed(1),
                    backdrop: `https://image.tmdb.org/t/p/w500${rec.backdrop_path}`,
                    release_date: rec.release_date,
                    year: rec.release_date ? new Date(rec.release_date).getFullYear() : 'N/A'
                }))
                : []
        };
    }
);

const metaTitle = computed(() => movie.value?.title ? `${movie.value.title} - goodmoov` : 'goodmoov');

const metaDescription = computed(() =>
    movie.value?.overview
        ? movie.value.overview.substring(0, 155) + '...'
        : 'Discover your next favorite movie.'
);

const metaImage = computed(() => movie.value?.backdrop || 'https://gmvbynad.vercel.app/images/logo.png');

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
    twitterCard: 'summary'
});

const genresList = computed(() => {
    if (!movie.value?.genres) return '';
    return movie.value.genres.map(g => g.name).join(', ');
});

const formattedRuntime = computed(() => {
    if (!movie.value?.runtime) return '';
    const hours = Math.floor(movie.value.runtime / 60);
    const minutes = movie.value.runtime % 60;
    return `${hours}h ${minutes}m`;
});

const goBack = () => {
    if (window.history.state.back) {
        router.back();
    } else {
        router.push('/');
    }
};
</script>

<template>
    <div class="flex flex-col gap-6 text-white">
        <div class="flex flex-row justify-between items-center">
            <button @click="goBack"
                class="flex items-center justify-center w-10 h-10 p-2 cursor-pointer text-white hover:text-primary/50 hover:brightness-75 hover:drop-shadow-md">
                <icon-back class="w-full h-full" />
            </button>
        </div>
        <div v-if="pending" class="flex items-center min-h-[200px] md:min-h-[346px] animate-pulse opacity-50">
            Loading...
        </div>
        <div v-else-if="error">
            Gagal memuat detail film.
        </div>
        <div v-else-if="movie" class="flex flex-col gap-8">
            <section class="flex flex-row gap-6">
                <img :src="movie.poster" :alt="movie.title"
                    class="w-[160px] md:w-1/3 h-[225px] md:h-auto object-cover object-center group-hover:brightness-[0.75]" />
                <div class="flex flex-col gap-1 justify-between md:justify-start">
                    <div class="flex flex-col gap-1">
                        <p class="text-sm">{{ movie.year }}</p>
                        <h1 class="text-xl md:text-3xl mb-2 font-semibold">{{ movie.title }}</h1>
                        <p class="text-sm md:text-base">{{ genresList }}</p>
                        <p class="text-sm md:text-base">{{ formattedRuntime }}</p>
                    </div>
                    <p class="text-sm md:text-base">⭐ {{ movie.vote }} / 10</p>
                </div>
            </section>
            <section class="flex flex-col gap-6">
                <div class="flex flex-col gap-1">
                    <div class="bg-primary w-[40px] h-[2px]" />
                    <h2 class="text-xl font-medium">Overview</h2>
                </div>
                <p>{{ movie.overview || "Ringkasan tidak tersedia." }}</p>
            </section>
            <section class="flex flex-col w-full gap-6">
                <div class="flex flex-col gap-1">
                    <div class="bg-primary w-[40px] h-[2px]" />
                    <h2 class="text-xl font-medium">Cast</h2>
                </div>
                <Slider :items="movie.cast">
                    <template #default="{ item }">
                        <div class="flex-none items-start w-[150px]">
                            <img class="w-full h-[180px] object-cover"
                                :src="item.profile_path ? `https://image.tmdb.org/t/p/w185${item.profile_path}` : 'https://via.placeholder.com/185x278.png?text=No+Image'"
                                :alt="item.name">
                            <span class="mt-2 text-center line-clamp-1 truncate mb-2">{{ item.name }}</span>
                        </div>
                    </template>
                </Slider>
            </section>
            <section v-if="movie.recommendations && movie.recommendations.length > 0" class="flex flex-col gap-6">
                <div class="flex flex-col gap-1">
                    <div class="bg-primary w-[40px] h-[2px]" />
                    <h2 class="text-xl font-medium">Recommended</h2>
                </div>
                <Slider :items="movie.recommendations">
                    <template #default="{ item }">
                        <NuxtLink :to="`/movie/${item.id}`"
                            class="flex flex-col w-[160px] gap-2 text-white group cursor-pointer">
                            <div class="relative">
                                <img :src="item.poster" :alt="item.title"
                                    class="w-full h-[225px] object-cover object-center group-hover:brightness-[0.75]" />
                                <div
                                    class="flex items-center absolute bottom-0 right-0 bg-black/50 text-xs px-2.5 py-1">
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
    </div>
</template>