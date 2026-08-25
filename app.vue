<template>
  <div class="app-wrapper">
    <!-- Main Navigation Bar -->
    <Navbar />

    <!-- Main Content Flow -->
    <main>
      <HeroSection />
      <ServicesSection />
      <QuoteCalculator />
      <AboutSection />
      <TestimonialsFaq />
      <ContactSection />
    </main>

    <!-- Footer -->
    <FooterSection />

    <!-- Interactive Floating Chatbot -->
    <ChatbotWidget />
  </div>
</template>

<script setup lang="ts">
// Nuxt 3 auto-imports components and stores
</script>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
