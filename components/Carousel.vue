<template>
  <div v-if="items.length > 0">
    <div class="relative w-full overflow-hidden" @mouseenter="stopAutoplay" @mouseleave="startAutoplay">
      <div 
        ref="carouselTrack"
        class="flex"
        :style="trackStyle"
        @transitionend="handleTransitionEnd"
      >
        <div 
          v-for="(item, index) in clonedItems" 
          :key="index" 
          :style="itemStyle"
          class="flex-shrink-0"
        >
          <div class="h-full px-2">
            <slot :item="item" :index="index" :isActive="index === currentIndex"></slot>
          </div>
        </div>
      </div>
    </div>

    <div v-if="items.length > 1" class="flex justify-center gap-2 mt-4">
      <button
        v-for="(_, dotIndex) in items"
        :key="dotIndex"
        @click="goToSlide(dotIndex)"
        :class="['w-2.5 h-2.5 rounded-full transition-all duration-300 border', 
                 dotIndex === activeOriginalIndex ? 'bg-primary w-6 border-transparent' : 'cursor-pointer bg-gray-100 border-transparent hover:border-primary']"
        aria-label="Go to slide"
      ></button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue';

const props = defineProps({
  items: {
    type: Array,
    required: true,
  },
  autoplay: {
    type: Boolean,
    default: true,
  },
  autoplayInterval: {
    type: Number,
    default: 4000,
  },
  peekRatio: {
    type: Number,
    default: 0.1,
  }
});

const carouselTrack = ref(null);
const currentIndex = ref(1);
const isTransitioning = ref(true);
let autoplayTimer = null;
const isAnimating = ref(false);

const totalOriginalItems = computed(() => props.items.length);

const clonedItems = computed(() => {
  if (totalOriginalItems.value === 0) return [];
  const first = props.items[0];
  const last = props.items[totalOriginalItems.value - 1];
  return [last, ...props.items, first];
});

const activeOriginalIndex = computed(() => {
  if (currentIndex.value === 0) return totalOriginalItems.value - 1;
  if (currentIndex.value > totalOriginalItems.value) return 0;
  return currentIndex.value - 1;
});

const totalItemWidth = computed(() => {
  if (!carouselTrack.value) return 0;
  const containerWidth = carouselTrack.value.parentElement.clientWidth;
  return containerWidth * (1 - (props.peekRatio * 2));
});

const trackStyle = computed(() => {
  if (!carouselTrack.value) return {};
  const offset = props.peekRatio * carouselTrack.value.parentElement.clientWidth;
  const slideMoveDistance = totalItemWidth.value;
  const transformValue = - (currentIndex.value * slideMoveDistance) + offset;
  
  return {
    transform: `translateX(${transformValue}px)`,
    transition: isTransitioning.value ? 'transform 0.5s ease-in-out' : 'none',
  };
});

const itemStyle = computed(() => ({
  width: `${totalItemWidth.value}px`,
}));

function nextSlide() {
  if (isAnimating.value || totalOriginalItems.value <= 1) return;
  isAnimating.value = true;
  isTransitioning.value = true;
  currentIndex.value++;
}

function goToSlide(index) {
  if (isAnimating.value || index === activeOriginalIndex.value) return;
  isAnimating.value = true;
  isTransitioning.value = true;
  currentIndex.value = index + 1;
}

function handleTransitionEnd() {
  const isAtLastClone = currentIndex.value > totalOriginalItems.value;
  const isAtFirstClone = currentIndex.value === 0;

  if (isAtLastClone || isAtFirstClone) {
    isTransitioning.value = false;
    if (isAtLastClone) {
      currentIndex.value = 1;
    } else {
      currentIndex.value = totalOriginalItems.value;
    }
  }
  isAnimating.value = false;
}

function startAutoplay() {
  stopAutoplay();
  if (props.autoplay && totalOriginalItems.value > 1) {
    autoplayTimer = setInterval(nextSlide, props.autoplayInterval);
  }
}

function stopAutoplay() {
  if (autoplayTimer) clearInterval(autoplayTimer);
}

onMounted(() => {
  if (props.items.length > 0) {
    startAutoplay();
  }
});

onUnmounted(() => {
  stopAutoplay();
});

watch(() => props.items, () => {
  nextTick(() => {
    currentIndex.value = 1;
    if (process.client) {
      startAutoplay();
    }
  });
});
</script>