<template>
    <v-navigation-drawer
      theme="dark"
      color="#363636"
      scrim="#212121"
      order="-1"
      temporary
      location="right"
      v-model="drawer"
      class="d-flex flex-column align-center"
    >
      <v-list class="navigation-list text-center" bg-color="transparent">
        <v-list-item>
          <v-btn icon="mdi-close" variant="text" @click="drawer = false" />
        </v-list-item>
        <v-list-item  @click="navigate('#about')">
            <v-icon>mdi-card-account-mail</v-icon>
            <v-list-item-title>{{$t('home.right-nav.about')}}</v-list-item-title>
        </v-list-item>
        <v-list-item  @click="navigate('#experience')">
            <v-icon>mdi-account-star</v-icon>
            <v-list-item-title>{{$t('home.right-nav.experience')}}</v-list-item-title>
        </v-list-item>
        <v-list-item  @click="navigate('#projects')">
            <v-icon>mdi-text-box-check</v-icon>
            <v-list-item-title>{{$t('home.right-nav.projects')}}</v-list-item-title>
        </v-list-item>
        <v-list-item  @click="navigate('#contact')">
            <v-icon>mdi-at</v-icon>
            <v-list-item-title>{{$t('home.right-nav.contact')}}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
</template>

<style scoped>
.navigation-list :deep(.v-list-item__content) {
  display: flex;
  flex-direction: column;
  padding: 12px;
}

.navigation-list :deep(.v-list-item__content > .v-icon) {
  width: 100%;
  margin-bottom: 2px;
}

.navigation-list :deep(.v-list-item:first-child .v-list-item__content) {
  align-items: center;
  padding: 0;
}
</style>

<script>
import { useGoTo } from "vuetify";

export default {
  name:"RightNav",
  setup() {
    return { goTo: useGoTo() };
  },
  data() {
    return {
      drawer: false,
      scrollOptions: {
        duration: 300,
        offset: 0,
        easing: "easeInOutCubic"
      }
    };
  },
  methods: {
    toggle() {
      this.drawer = !this.drawer;
    },
    navigate(target){
      this.goTo(target, this.scrollOptions);
      this.toggle();
    }
  }
};
</script>