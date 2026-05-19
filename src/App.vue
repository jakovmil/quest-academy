<script setup>
import Footer from './components/Footer.vue';
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
    
    <nav class="w-full bg-gradient-to-b from-[#1b5468] to-quest-blue-dark relative overflow-hidden">
      
      <div class="absolute inset-0 z-0 bg-[url('/doodle.png')] bg-repeat bg-[length:2050px] opacity-10 pointer-events-none mix-blend-overlay"></div>

      <div class="container mx-auto px-6 py-3 flex justify-between items-center relative z-10">
        
        <router-link to="/" class="flex items-center gap-2">
          <img src="/QuestAcademyLogo.svg" alt="Quest Academy Logo" class="h-10 brightness-0 invert opacity-90 hover:opacity-100 transition" />
        </router-link>
        
        <div class="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
          <router-link to="/features" class="hover:text-white transition">Features</router-link>
          <router-link to="/about" class="hover:text-white transition">About Us</router-link>
          <router-link to="/investors" class="hover:text-white transition">For Investors</router-link>
        </div>
        
        <a href="mailto:contact@questacademy.com" class="bg-quest-orange text-white px-5 py-2 text-sm rounded-lg font-bold hover:bg-orange-600 transition shadow-sm">
          Contact Us
        </a>
        
      </div>
    </nav>

    <main class="flex-grow">
      <router-view />
    </main>

    <Footer />
    
  </div>
</template>