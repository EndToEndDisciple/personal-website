<template>
  <v-container
    fluid
    style="height:100vh;position:relative"
    class="d-flex align-start"
    color="primary"
  >
    <v-row class="mt-5">
    <v-col cols="1"></v-col>
      <v-col cols="11">
        <v-container>
          <v-row>
            <v-col class="mb-4">
              <div class="text-title-large text-blue font-weight-bold mb-4">{{$t('home.my-name-is')}}</div>
              <transition name="slide-fade">
                <div
                  transition="fade-transition"
                  class="text-headline-large text-sm-display-large font-weight-bold mb-4"
                  v-if="showName"
                >
                  {{$t('home.radoslav-mandev')}}
                </div>
              </transition>
              <transition name="slide-fade">
                <h2
                  transition="fade-transition"
                  v-if="showTitle"
                  class="text-headline-large text-sm-display-medium font-weight-bold mb-5 text-grey"
                >
                  {{$t('home.build-and-research')}}
                  <Rotator />
                </h2>
              </transition>
              <transition name="slide-fade">
                <p
                  transition="fade-transition"
                  v-if="showBio"
                  class="description text-body-large font-weight-regular"
                >
                  {{$t('home.I-am')}}
                  <span class="font-weight-bold text-blue">{{$t('home.cs-stud')}}</span>{{$t('home.spec')}}
                  <b>{{$t('home.web-dev')}}</b> {{$t('home.and')}}
                  <b>{{$t('home.cybersec')}}</b>{{$t('home.special')}}.
                </p>
              </transition>
              <transition name="slide-fade">
                <v-btn
                  class="mt-2 pa-6 rounded-e-0"
                  v-if="showBio"
                  theme="dark"
                  color="blue"
                  target="_blank"
                  :href="mailTo"
                >
                  <v-icon class="mr-5" size="24">fa:fas fa-envelope</v-icon>{{$t('home.get-in-touch')}}
                </v-btn>
              </transition>
              <transition name="slide-fade">
                <v-btn
                  class="mt-2 pt-6 pb-6 pl-0 pr-0 rounded-s-0"
                  v-if="showBio"
                  style="font-size:1em"
                  theme="dark"
                  color="blue"
                  target="_blank"
                  href="https://keys.openpgp.org/vks/v1/by-fingerprint/26095BB3F98CE19B104117C03F6225CF9F1B5979"
                >
                  PGP
                </v-btn>
              </transition>
            </v-col>
          </v-row>
        </v-container>
      </v-col>
      <v-col cols="1" class="text-right align-self-end"></v-col>
    </v-row>
    <div class="down-arrow" @click="goTo('#about', scrollOptions)">
      <v-icon size="50">fa:fas fa-chevron-down</v-icon>
    </div>
  </v-container>
</template>

<style scoped>
.down-arrow {
  position: absolute;
  bottom: 60px;
  width: 80px;
  height: 80px;
  left: calc(50vw - 20px);
  animation: downArrow 0.8s linear infinite;
  opacity: 0;
}

@keyframes downArrow {
  0% {
    opacity: 0;
    transform: translateY(-30px);
  }

  100% {
    opacity: 1;
    transform: translateY(0px);
  }
}

.description {
  width: 400px;
}

@media only screen and (max-width: 599px) {
  .description {
    width: 100%;
  }
}
</style>

<script>
import { useGoTo } from "vuetify";
import Rotator from "@/components/Rotator.vue";

export default {
  name: "Home",
  props: ['isDark'],
  setup() {
    return { goTo: useGoTo() };
  },
  data: () => ({
    showName: false,
    showTitle: false,
    showBio: false,
    mailTo: "mailto:radoslav@mandev.info",
    scrollOptions: {
      duration: 600,
      offset: 0,
    }
  }),
  components: {
    Rotator,
  },
  mounted: function () {

    setTimeout(() => {
      this.showName = true;
    }, 300);
    setTimeout(() => {
      this.showTitle = true;
    }, 500);
    setTimeout(() => {
      this.showBio = true;
    }, 700);
  },
};
</script>