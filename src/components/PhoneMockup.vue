<template>
  <div class="relative mx-auto border-gray-900 bg-gray-900 border-[8px] rounded-[2.5rem] h-[550px] w-[260px] shadow-2xl flex-shrink-0 z-10">
    <div class="w-[120px] h-[18px] bg-gray-900 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute z-20"></div>
    <div class="h-[46px] w-[3px] bg-gray-900 absolute -left-[11px] top-[124px] rounded-s-lg"></div>
    <div class="h-[46px] w-[3px] bg-gray-900 absolute -left-[11px] top-[178px] rounded-s-lg"></div>
    <div class="h-[64px] w-[3px] bg-gray-900 absolute -right-[11px] top-[142px] rounded-e-lg"></div>
    
    <div class="rounded-[2rem] overflow-hidden w-full h-full bg-quest-cream relative">
      <transition-group name="fade">
        <img
          v-for="(img, index) in images"
          :key="img"
          v-show="currentIndex === index"
          :src="img"
          class="absolute inset-0 w-full h-full object-cover"
          alt="Quest Academy App Screen"
        />
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// Referencing the images placed in the public folder
const images = [
  '/screen1.png',
  '/screen2.png',
  '/screen3.png',
  '/screen4.png'
];

const currentIndex = ref(0);
let interval;

onMounted(() => {
  // Rotate images every 3 seconds
  interval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.length;
  }, 3000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1s ease-in-out;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>