<template>
  <div v-if="items && items.length" class="relative">
    <div 
      ref="carouselTrack"
      class="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth"
      style="scrollbar-width: none;" 
      @scroll.passive="handleScroll"
    >
      <div 
        v-for="(item, index) in items" 
        :key="index" 
        :style="{ 'min-width': `${itemWidthPercent}%` }"
        class="snap-start"
      >
        <slot :item="item" :index="index"></slot>
      </div>
    </div>
    <button v-show="!isAtStart" @click="prev" class="absolute top-1/2 -translate-y-1/2 -left-4 bg-black/50 text-white p-3 rounded-full hover:bg-black/80 transition-all z-10">
      &lt;
    </button>
    <button v-show="!isAtEnd" @click="next" class="absolute top-1/2 -translate-y-1/2 -right-4 bg-black/50 text-white p-3 rounded-full hover:bg-black/80 transition-all z-10">
      &gt;
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  
  breakpoints: {
    type: Object,
    default: () => ({
      640: 2,
      768: 3,
      1024: 4,
      1280: 6,
      1536: 8,
    }),
  },
});

const itemsToShow = ref(6);
const carouselTrack = ref(null);
const isAtStart = ref(true);
const isAtEnd = ref(false);

const itemWidthPercent = computed(() => 100 / itemsToShow.value);

function next() {
  if (!carouselTrack.value) return;
  carouselTrack.value.scrollBy({ left: carouselTrack.value.clientWidth, behavior: 'smooth' });
}

function prev() {
  if (!carouselTrack.value) return;
  carouselTrack.value.scrollBy({ left: -carouselTrack.value.clientWidth, behavior: 'smooth' });
}

function handleScroll() {
  if (!carouselTrack.value) return;
  const el = carouselTrack.value;
  isAtStart.value = el.scrollLeft <= 0;
  isAtEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
}

function updateItemsToShow() {
  const screenWidth = window.innerWidth;
  
  const sortedBreakpoints = Object.keys(props.breakpoints).map(Number).sort((a, b) => a - b);
  
  const activeBreakpoint = sortedBreakpoints.find(bp => screenWidth < bp);
  
  if (activeBreakpoint) {
    itemsToShow.value = props.breakpoints[activeBreakpoint];
  } else {
    itemsToShow.value = props.breakpoints[sortedBreakpoints[sortedBreakpoints.length - 1]];
  }
}

onMounted(() => {
  updateItemsToShow();
  handleScroll();
  window.addEventListener('resize', updateItemsToShow);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateItemsToShow);
});
</script>

<style>
.snap-x::-webkit-scrollbar {
  display: none;
}
</style>
