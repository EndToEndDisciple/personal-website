<template>
  <SectionBase>
    <template #header>
      <div id="about" class="text-headline-small text-sm-headline-large">
        <span class="text-blue">01.</span>
        {{$t('about.about-me')}}
      </div>
    </template>
    <template #content>
      <v-container>
        <v-row>
          <v-col cols="12" md="4" class="d-flex flex-row align-center justify-center">
            <div class="profile-picture-container">
              <v-img
                class="mx-auto"
                src="@/assets/profile-pic.jpg"
                lazy-src="@/assets/profile-pic.jpg"
                cover
              ></v-img>
            </div>
          </v-col>
          <v-col cols="12" md="8" class="px-xs-0">
            <v-list class="content-list" bg-color="transparent">
              <v-list-item>
                <template #prepend>
                  <v-icon color="blue" class="mb-3">fa:fas fa-user-tag</v-icon>
                </template>
                  <p style="line-height:120%;">
                    {{$t('about.me.my-name-is')}}<b>{{$t('about.me.radoslav-mandev')}}</b>{{$t('about.me.born-in')}}
                  </p>
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon color="blue" class="mb-3">fa:fas fa-graduation-cap</v-icon>
                </template>
                  <p style="line-height:120%;">
                    {{$t('about.study.degree')}}<b>{{$t('about.study.backend')}}</b>{{$t('about.study.deg')}}<b>{{$t('about.study.cs')}}</b>{{$t('about.study.de')}}.
                  </p>
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon color="blue" class="mb-3">fa:fas fa-briefcase</v-icon>
                </template>
                  <p style="line-height:120%;">
                    {{$t('about.field.passion')}}<b>{{$t('about.field.tech')}}</b>, <b>{{$t('about.field.web')}}</b>, <b>IT-</b>, <b>{{$t('about.field.cybersecurity')}}</b>{{$t('about.field.and')}}<b>{{$t('about.field.programming')}}</b>.
                  </p>
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon color="blue" class="mb-3">fa:fas fa-camera</v-icon>
                </template>
                  <p style="line-height:120%;">
                    {{$t('about.hobbies.h1')}}<b>{{$t('about.hobbies.h2')}}</b>{{$t('about.hobbies.h3')}}<b>{{$t('about.hobbies.h4')}}</b>{{$t('about.hobbies.h5')}}<b>{{$t('about.hobbies.h6')}}</b>{{$t('about.hobbies.h7')}}.
                  </p>
              </v-list-item>
            </v-list>
          </v-col>
        </v-row>
      </v-container>
    </template>
  </SectionBase>
</template>
<style>
.content-list .fa-graduation-cap {
  width: 30px;
}

.profile-picture-container {
  overflow: hidden;
  width: 300px;
  max-width: 100%;
  height: 300px;
  text-align: center;
  box-shadow: #a8a8a8 -10px 10px;
  border-radius: 1%;
}
</style>
<script>
import SectionBase from "@/sections/SectionBase.vue";
export default {
  name: "About",
  props: {isDark:Boolean},
  components: {
    SectionBase,
  },
};
</script>
