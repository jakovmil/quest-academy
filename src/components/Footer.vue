<template>
  <footer class="bg-black border-t border-gray-800 pt-12 pb-8 mt-auto">
    <div class="container mx-auto px-6">
      <div class="flex flex-col md:flex-row justify-between items-center mb-8">
        <div class="mb-4 md:mb-0">
          <img src="/QuestAcademyLogo.svg" alt="Quest Academy" class="h-8 brightness-0 invert opacity-70 hover:opacity-100 transition duration-300" />
        </div>
        <div class="flex space-x-6 text-sm text-gray-400 font-medium">
          <router-link to="/features" class="hover:text-white transition">Features</router-link>
          <router-link to="/about" class="hover:text-white transition">About Us</router-link>
          <router-link to="/investors" class="hover:text-white transition">For Investors</router-link>
        </div>
      </div>
      
      <div class="text-center text-gray-600 text-sm flex flex-col md:flex-row justify-between border-t border-gray-800 pt-8">
        <p>&copy; {{ new Date().getFullYear() }} Quest Academy. All rights reserved.</p>
        <p class="mt-2 md:mt-0">Born in Mostar</p>
      </div>
    </div>
  </footer>
</template>