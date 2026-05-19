<template>
  <div class="bg-gradient-to-b from-quest-blue-dark to-gray-900 min-h-screen py-20 relative overflow-hidden flex flex-col justify-center">

    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-96 bg-quest-blue-light rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

    <div class="container mx-auto px-6 max-w-5xl relative z-10">

      <div class="text-center mb-16 animate-fade-in-up">
        <span class="text-quest-orange font-bold uppercase tracking-wider mb-2 block">Partner With Us</span>
        <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-6">Invest in the Future of Play</h1>
        <p class="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
          We are actively seeking strategic partnerships and early-stage investment to bring Quest Academy from a proven hackathon prototype to a market-ready application.
        </p>
      </div>

      <div class="bg-white p-10 md:p-14 rounded-[2rem] shadow-2xl text-center max-w-3xl mx-auto animate-fade-in-up border border-gray-100" style="animation-delay: 0.2s;">
        <h2 class="text-3xl font-extrabold text-gray-900 mb-4">Let's start a conversation.</h2>
        <p class="text-lg text-gray-600 mb-10 max-w-xl mx-auto leading-relaxed">
          Reach out to our team to discuss our roadmap, market strategy, and the technology behind Quest Academy.
        </p>

        <a href="mailto:contact@questacademy.com" class="inline-flex items-center justify-center gap-3 bg-quest-orange text-white text-lg px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 w-full md:w-auto">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          contact@questacademy.com
        </a>
      </div>
      <br><br><br><br>
      <div class="grid md:grid-cols-3 gap-6 mb-16 animate-fade-in-up" style="animation-delay: 0.1s;">
        
        <div class="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition duration-300">
          <div class="w-12 h-12 bg-quest-orange/20 rounded-2xl flex items-center justify-center mb-5">
            <svg class="w-6 h-6 text-quest-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Award-Winning</h3>
          <p class="text-gray-400 leading-relaxed">First place winners at the Smart Campus Hackathon, proving early market interest and technical execution.</p>
        </div>

        <div class="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition duration-300">
          <div class="w-12 h-12 bg-quest-blue-light/20 rounded-2xl flex items-center justify-center mb-5">
            <svg class="w-6 h-6 text-quest-blue-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Growing Market</h3>
          <p class="text-gray-400 leading-relaxed">Addressing a critical pain point for modern parents: healthy, developmental screen time alternatives.</p>
        </div>

        <div class="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-[2rem] hover:bg-white/10 transition duration-300">
          <div class="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-5">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
          </div>
          <h3 class="text-xl font-bold text-white mb-2">Scalable Tech</h3>
          <p class="text-gray-400 leading-relaxed">Built on modern, robust frameworks designed to scale seamlessly from a local prototype to a global platform.</p>
        </div>

      </div>

    </div>
  </div>
</template>