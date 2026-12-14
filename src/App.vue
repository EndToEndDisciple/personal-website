<template>
  <v-app :theme="isDark ? 'dark' : 'light'">
    <v-app-bar scroll-behavior="hide" color="app-bar" :height="$vuetify.display.smAndDown ? 56 : 64"
               flat v-if="$route.name != 'loading'">
      <div class="header-controls d-flex align-center justify-center">
        <v-switch v-model="isDark" class="theme-switch mt-5">
          <template #prepend>
              <v-icon :color="themeColor" size="27" >mdi-white-balance-sunny</v-icon>
          </template>
        </v-switch>
        <v-icon class="ml-10" size="30" :color="themeColor">mdi-web</v-icon>
        <LanguageChanger />
      </div>
      <v-spacer></v-spacer>
      <v-spacer></v-spacer>
      <div class="d-none d-sm-flex flex-row nav-links align-center">
        <div @click="goTo('#about', scrollOptions)">
          <span :class="isDark ? 'text-yellow' : 'text-blue'">01.</span> {{$t('home.right-nav.about')}}
        </div>
        <div @click="goTo('#experience', scrollOptions)">
          <span :class="isDark ? 'text-yellow' : 'text-blue'">02.</span> {{$t('home.right-nav.experience')}}
        </div>
        <div @click="goTo('#projects', scrollOptions)">
          <span :class="isDark ? 'text-yellow' : 'text-blue'">03.</span> {{$t('home.right-nav.projects')}}
        </div>
        <div @click="goTo('#contact', scrollOptions)">
          <span :class="isDark ? 'text-yellow' : 'text-blue'">04.</span> {{$t('home.right-nav.contact')}}
        </div>
      </div>
      <v-app-bar-nav-icon class="d-flex d-sm-none" @click="toggleDrawer()" />
    </v-app-bar>

    <v-main style="scroll-snap-type:y proximity;position:relative">
      <router-view :isDark="isDark"></router-view>
      <div class="social-links d-none d-sm-flex">
        <Social :isDark="isDark"/>
      </div>
    </v-main>
    <RightNav ref="rightNav" />
  </v-app>
</template>

<style>
@layer vuetify-core.reset {
  h1, h2, h3, h4, h5, h6, p {
    margin: 0;
  }
}

/* Preserve the padding-based grid that the portfolio layout was built for. */
@layer vuetify-overrides {
  .v-row {
    gap: unset;
    margin: calc(var(--v-col-gap-y) * -.5) calc(var(--v-col-gap-x) * -.5);
  }

  .v-row + .v-row {
    margin-top: calc(var(--v-col-gap-y) * .5);
  }

  .v-col {
    padding: calc(var(--v-col-gap-y) * .5) calc(var(--v-col-gap-x) * .5);
    flex-basis:
      var(--v-col-is-size, calc(100% * var(--v-col-size) / var(--v-col-size-columns)))
      var(--v-col-is-auto, auto)
      var(--v-col-is-grow, 0);
  }

  .v-icon {
    color: rgba(var(--v-theme-on-surface), var(--v-portfolio-icon-opacity));
  }

  .v-app-bar .v-toolbar__content {
    padding: 4px 16px;
    color: rgba(var(--v-theme-on-surface), var(--v-app-bar-content-opacity));
  }

  .theme-switch {
    --v-input-control-height: 24px;
    grid-template-rows: 24px auto;
    flex-shrink: 0;
  }

  .header-controls {
    min-width: 0;
  }

  .theme-switch .v-selection-control__wrapper {
    height: 24px;
  }

  .theme-switch .v-input__control {
    padding-inline-end: 6px;
  }

  .theme-switch .v-input__prepend {
    align-items: flex-start;
  }

  .theme-switch .v-input__prepend > .v-icon {
    opacity: 1;
  }

  .content-list .v-list-item__content {
    padding: 12px 0;
  }

  .content-list .v-list-item__prepend {
    align-self: flex-start;
    margin: 16px 0;
    padding-top: 0;
  }

  .v-card-title + .v-card-subtitle {
    margin-top: -16px;
  }
}

.v-application p {
  margin-bottom: 16px;
}

.social-links {
  writing-mode: vertical-rl;
  text-orientation: mixed;
  width: 45px;
  height: 75vh;
  position: fixed;
  right: 16px;
  bottom: 0px;
  padding-right: 16px;
  text-align: center;
}

.theme-toggle{
  width:80px;
  height:150px;
  position:fixed;
  display:none;
  top:0px;
  left:0px;
}
.nav-links div {
  margin-left: 16px;
  cursor: pointer;
}
.nav-links span {
  color: themeColor;
  font-weight: bold;
}
.nav-links div:hover {
  text-decoration: underline;
}
.slide-fade-enter-active {
  transition: all 0.8s ease;
}
.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter-from, .slide-fade-leave-to {
  transform: translateX(10px);
  opacity: 0;
}
</style>

<script>
import { useGoTo } from "vuetify";
import RightNav from "@/components/RightNav.vue";
import Social from "@/components/Social.vue";
import LanguageChanger from "@/components/LanguageChanger.vue";

export default {
  name: "App",
  components: {
    RightNav,
    Social,
    LanguageChanger
  },

  setup() {
    return { goTo: useGoTo() };
  },

  data: () => ({
    scrollOptions: {
      duration: 600,
      offset: 0,
      easing: "easeInOutCubic",
    },
    isDark:false
  }),

  computed: {
    themeColor(){
      return this.isDark ? 'yellow' : 'blue-lighten-3';
    }

  },

  methods: {
    toggleDrawer() {
      this.$refs.rightNav.toggle();
    },
  },
};
</script>
