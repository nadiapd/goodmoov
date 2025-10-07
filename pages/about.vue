<script setup>
useHead({
  title: 'About This Site',
  meta: [
    { name: 'description', content: 'Information about this site, its data sources, and the TMDB API usage.' }
  ]
})
</script>

<template>
  <div class="flex flex-col gap-6 text-white max-w-3xl mx-auto px-4 py-8">
    <div class="text-center border-b border-gray-700 pb-4">
      <h1 class="text-3xl font-bold text-primary">About This Site</h1>
      <p class="mt-2 text-gray-400">
        Transparency and proper attribution are important to us.
      </p>
    </div>
    <section class="flex flex-col gap-4">
      <h2 class="text-2xl font-semibold">Data Source</h2>
      <p class="text-gray-300">
        All data is sourced from 
        <a 
          href="https://www.themoviedb.org/" 
          target="_blank" 
          rel="noopener noreferrer"
          class="text-primary hover:underline"
        >
          The Movie Database (TMDB)
        </a>.
      </p>

      <div class="p-4 border-l-4 border-primary bg-gray-800 rounded-r-lg">
        <p class="italic text-gray-300">
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </div>
    </section>
    <section class="flex flex-col gap-4">
      <h2 class="text-2xl font-semibold">Project Status</h2>
      <p class="text-gray-300">
        This website is a non-commercial project created for educational and assessment purposes. It utilizes the free developer plan offered by The Movie Database (TMDB).
      </p>
      <p class="text-gray-300">
        As a result, the API usage is subject to certain limitations. We appreciate your understanding if you experience any temporary slowdowns or data access issues.
      </p>
    </section>
    <div class="text-center">
      <p class="text-gray-400">
        Thank you for visiting!
      </p>
    </div>
  </div>
</template>