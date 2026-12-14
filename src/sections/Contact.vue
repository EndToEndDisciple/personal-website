<template>
  <SectionBase>
    <template #header>
      <div id="contact" class="text-headline-small text-sm-headline-large">
        <span class="text-blue"> 04. </span>
        {{$t('cont.title')}}
      </div>
    </template>
    <template #content>
      <v-container class="d-flex flex-column text-center align-center">
        <div
          class="text-grey ma-5 pa-5 align-center text-center text-headline-small text-sm-headline-large"
          style="max-width: 85%"
        >
          {{$t('cont.text.I-am')}}<b>{{$t('cont.text.contacts')}}</b>{{$t('cont.text.and')}}<b>{{$t('cont.text.opportunities')}}</b>{{$t('cont.text.email')}}
        </div>
        <v-container class="fill-height" fluid>
          <v-row no-gutters class="align-center justify-center">
            <v-col cols="12" md="4" class="mt-5 mb-5">
              <v-btn
                theme="dark"
                color="blue"
                class="rounded-e-0 pa-6"
                size="large"
                href="mailto:radoslav@mandev.info"
                target="_blank"
                >
                  <v-icon class="mr-4" size="24">fa:fas fa-envelope</v-icon>
                  {{$t('cont.get-in-touch')}}
              </v-btn>
                <v-btn
                theme="dark"
                color="blue"
                class="rounded-s-0 mr-0 ml-0 pt-6 pb-6"
                href="https://keys.openpgp.org/vks/v1/by-fingerprint/26095BB3F98CE19B104117C03F6225CF9F1B5979"
                target="_blank"
                >
                  PGP
              </v-btn>
            </v-col>
          </v-row>
        </v-container>
        <Social :isDark="isDark" class="mt-5 pt-5 hidden-sm-and-up" />
      </v-container>
    </template>
  </SectionBase>
</template>
<script>
import SectionBase from "@/sections/SectionBase.vue";
import Social from "@/components/Social.vue";

export default {
  name: "Contact",
  components: {
    SectionBase,
    Social,
  },
  props: { isDark: Boolean },
};
</script>