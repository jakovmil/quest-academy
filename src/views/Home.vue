<script setup>
import PhoneMockup from '../components/PhoneMockup.vue';
</script>

<template>
  <div>
    <div class="bg-gradient-to-b from-quest-blue-dark to-gray-900 pb-20 pt-10 relative overflow-hidden">
      
  <div class="absolute inset-0 z-0 bg-[url('/grass.jpg')] bg-cover bg-center opacity-20"></div>

  <div class="container mx-auto px-6 flex flex-col md:flex-row items-center relative z-10">
    
    <div class="md:w-1/2 flex flex-col items-start text-left opacity-0 animate-fade-in-up md:pl-10 lg:pl-16">
      <span class="text-quest-orange font-bold uppercase tracking-wider mb-2">Bridging the Digital-Physical Divide</span>
      <h1 class="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
        Reimagining Screen Time for Motor Skill Development
      </h1>
      <p class="text-lg text-gray-200 mb-8 max-w-lg">
        Quest Academy transforms passive tablet use into active physical play. We guide children through real-world, hands-on tasks that develop crucial motor skills while providing parents with actionable progress metrics.
      </p>
      <div class="flex gap-4">
        <router-link to="/investors" class="bg-quest-orange text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg">
          Partner With Us
        </router-link>
        <router-link to="/features" class="bg-transparent text-white border-2 border-white px-6 py-3 rounded-lg font-bold hover:bg-white hover:text-gray-900 transition">
          Explore Features
        </router-link>
      </div>
    </div>
    
    <div class="md:w-1/2 mt-12 md:mt-0 flex justify-center relative opacity-0 animate-fade-in-up" style="animation-delay: 0.2s;">
      
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-quest-blue-light rounded-full blur-3xl opacity-20 z-0"></div>

      <div class="relative flex items-end mt-8">
        
        <div class="relative z-20 -mr-16 md:-mr-24 lg:-mr-32 pointer-events-none">
          
          <img src="/3.png" alt="Kid pointing at app" class="w-64 md:w-80 lg:w-96 relative z-20 drop-shadow-2xl animate-levitate" />
          
          <div class="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-5 bg-black rounded-full blur-xl z-10 animate-shadow-pulse"></div>

        </div>
        <div class="relative z-10">
          <PhoneMockup />
        </div>
        
      </div>
    </div>
  </div>
</div>



        <div class="py-24 bg-gray-50">
      <div class="container mx-auto px-6 max-w-6xl">
        
        <div class="text-center mb-16 animate-fade-in-up">
          <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">How Quest Academy Works</h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">Three simple steps to transform passive screen time into active skill-building.</p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 lg:gap-10 animate-fade-in-up" style="animation-delay: 0.2s;">
          
          <div class="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 group text-left">
            <div class="w-14 h-14 bg-quest-blue-light/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <svg class="w-8 h-8 text-quest-blue-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">1. Receive Quests</h3>
            <p class="text-gray-600 leading-relaxed text-lg">
              Children are presented with fun, engaging physical tasks directly on their device.
            </p>
          </div>

          <div class="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 group text-left">
            <div class="w-14 h-14 bg-quest-orange/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <svg class="w-8 h-8 text-quest-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">2. Step Away & Create</h3>
            <p class="text-gray-600 leading-relaxed text-lg">
              The screen goes down. Kids use their hands to draw, build, or solve the real-world quest.
            </p>
          </div>

          <div class="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 group text-left">
            <div class="w-14 h-14 bg-quest-blue-dark/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
              <svg class="w-8 h-8 text-quest-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-4">3. Earn & Level Up</h3>
            <p class="text-gray-600 leading-relaxed text-lg">
              Completed tasks earn XP, unlocking new levels and encouraging consistent motor skill practice.
            </p>
          </div>

        </div>
      </div>
    </div>
    </div>
</template>