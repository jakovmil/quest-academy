<template>
  <div class="py-20 bg-gradient-to-b from-quest-blue-dark to-gray-900 min-h-screen">
    <div class="container mx-auto px-6 max-w-6xl">
      
      <div class="text-center mb-20 animate-fade-in-up">
        <span class="text-quest-orange font-bold uppercase tracking-wider mb-2 block">Why Quest Academy?</span>
        <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-6">Designed for Kids, Built for Growth</h1>
        <p class="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
          Core mechanics that keep children engaged while passively improving their real-world motor skills.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-8 lg:gap-10 animate-fade-in-up" style="animation-delay: 0.2s;">
        
        <div class="bg-white p-10 rounded-[2rem] shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300 group">
          <div class="w-14 h-14 bg-quest-blue-light/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
            <svg class="w-8 h-8 text-quest-blue-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Daily Physical Quests</h3>
          <p class="text-gray-600 leading-relaxed text-lg">
            Replacing mindless scrolling with tactile challenges. Quests involve origami, drawing, balancing objects, and other activities specifically designed to refine fine and gross motor skills.
          </p>
        </div>

        <div class="bg-white p-10 rounded-[2rem] shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300 group">
          <div class="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
            <svg class="w-8 h-8 text-quest-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
            </svg>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Gamified Progression</h3>
          <p class="text-gray-600 leading-relaxed text-lg">
            Familiar UI elements like XP bars, avatars, and leaderboards provide dopamine-driven rewards for completing healthy, offline activities.
          </p>
        </div>

        <div class="md:col-span-2 bg-gradient-to-br from-quest-blue-dark to-gray-900 p-10 md:p-14 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:-translate-y-1 transition duration-300 mt-4 border border-white/10">
          <div class="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-quest-blue-light rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition duration-500"></div>
          
          <div class="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div class="flex-1 text-left">
              
              <h3 class="text-3xl font-bold text-white mb-4">Parent Analytics Dashboard</h3>
              <p class="text-gray-300 leading-relaxed text-lg mb-0">
                A dedicated portal for parents to track their child's development. View metrics on fine vs. gross motor skill progression, monitor total active offline time, and manage daily app limits.
              </p>
            </div>
            
            <div class="w-full md:w-1/3 flex justify-center hidden sm:flex">
               <div class="w-full max-w-[240px] aspect-square rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 flex flex-col gap-4 shadow-inner">
                  <div class="w-full h-3 bg-white/20 rounded-full"></div>
                  <div class="w-3/4 h-3 bg-white/20 rounded-full"></div>
                  <div class="w-1/2 h-3 bg-quest-orange/80 rounded-full mb-auto shadow-[0_0_10px_rgba(255,149,0,0.5)]"></div>
                  <div class="flex gap-3 mt-auto">
                    <div class="w-10 h-10 rounded-full bg-quest-blue-light/50"></div>
                    <div class="w-10 h-10 rounded-full bg-white/10"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  </div>
</template>