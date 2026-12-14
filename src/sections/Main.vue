<template>
  <div :class="theme">
    <Home :isDark="isDark" />
    <About :isDark="isDark"/>
    <Experience :isDark="isDark"/>
    <Projects :isDark="isDark"/>
    <Contact :isDark="isDark" />
    <div :class="[theme,'pb-5','text-center','font-weight-bold','repo-link']">
      <a href="https://github.com/Radotornado/personal-website" target="_blank">
        <v-icon class="mr-2 mb-1">fa:fab fa-github</v-icon>
        <span>{{$t('main.built-by-me')}}</span>
      </a>
    </div>
  </div>
</template>
<style scoped>
.white-text {
  color:white;
}
.repo-link a {
    text-decoration:none;
    opacity:0.6;
    color:gray;
}
.repo-link a:hover {
    text-decoration:none;
    opacity:1;
    color:gray;
}
</style>
<script>
import Home from "@/sections/Home.vue";
import About from "@/sections/About.vue";
import Experience from "@/sections/Experience.vue";
import Projects from "@/sections/Projects.vue";
import Contact from "@/sections/Contact.vue";

export default {
  name: "MainPage",
  props: {'isDark':Boolean},
  components: {
    Home,
    About,
    Experience,
    Projects,
    Contact
  },
  computed: {
    theme(){
      return this.isDark ? ['bg-secondary','white-text'] : '';
    }
  }
};
</script>