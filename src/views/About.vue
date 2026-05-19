<template>
  <div class="bg-gradient-to-b from-quest-blue-dark to-gray-900 min-h-screen pb-20 relative overflow-hidden">
    
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-quest-blue-light rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

    <div class="pt-24 pb-16 text-center px-6 relative z-10">
       <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4 animate-fade-in-up">Our Story</h1>
       <p class="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style="animation-delay: 0.1s;">
         From a hackathon concept to a mission-driven platform changing how kids interact with technology.
       </p>
    </div>

    <div class="container mx-auto px-6 max-w-4xl relative z-20">
      
      <div class="bg-white p-10 md:p-14 rounded-[2rem] shadow-2xl border border-gray-100 mb-20 animate-fade-in-up" style="animation-delay: 0.2s;">
        <span class="text-quest-orange font-bold uppercase tracking-wider mb-4 block text-center">The Spark</span>
        <p class="text-lg text-gray-700 mb-6 leading-relaxed text-center">
          Quest Academy was born out of the <strong class="text-gray-900">Smart Campus Hackathon in Mostar</strong>, where our project took first place. We noticed a growing problem: children are spending unprecedented amounts of time glued to screens, sacrificing the tactile, hands-on experiences necessary for proper motor skill development.
        </p>
        <p class="text-lg text-gray-700 leading-relaxed text-center">
          We built an application that doesn't just block screen time, but transforms the device into a tool that encourages physical interaction with the real world.
        </p>
      </div>

      <div class="text-center animate-fade-in-up" style="animation-delay: 0.3s;">
        <h2 class="text-3xl font-extrabold text-white mb-10">Meet the Team</h2>
        
        <div class="relative rounded-[2rem] overflow-hidden shadow-2xl group border border-white/20 mb-8 bg-gray-900 aspect-video md:aspect-auto md:h-[450px]">
          <img src="/team.jpg" alt="Quest Academy Team" class="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90 group-hover:opacity-100" />
          
          <div class="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end justify-center pb-8">
            <p class="text-white font-bold text-lg md:text-xl tracking-wide">
              Jakov &middot; Tin &middot; Gabrijel &middot; Nikola &middot; Stjepan
            </p>
          </div>
        </div>

        <p class="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
          We are a team of IT students passionate about using technology to solve modern parenting challenges and improve early childhood development.
        </p>
      </div>

    </div>
  </div>
</template>