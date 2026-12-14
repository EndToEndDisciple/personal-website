<template>
  <div class="locale-changer">
    <v-container>
      <v-row>
        <v-col cols="8" md="5">
          <v-select v-model="$i18n.locale" :items="langs" item-title="full" item-value="short"
                    :list-props="{ style: { backgroundColor: '#d8d8d8' }, theme: 'light', color: 'black', density: 'default' }"
                    :menu-props="{ location: 'top start', origin: 'top start' }"
                    class="mt-6" variant="underlined" density="compact" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.locale-changer {
  width: 305px;
  min-width: 109px;
}

.locale-changer :deep(.v-field) {
  color: rgb(var(--v-theme-on-surface));
}

.locale-changer :deep(.v-field__input) {
  padding-block: 7px;
  line-height: 18px;
  color: rgba(var(--v-theme-on-surface), var(--v-app-bar-content-opacity));
}

.locale-changer :deep(.v-field:not(.v-field--focused):hover .v-field__outline) {
  --v-field-border-opacity: var(--v-app-bar-content-opacity);
}

.locale-changer :deep(.v-select__selection) {
  line-height: 18px;
}

.locale-changer :deep(.v-field__append-inner) {
  align-items: center;
  padding-top: 0;
}

.locale-changer :deep(.v-field__append-inner > .v-icon) {
  opacity: 1;
}
</style>

<script>
export default {
  name: 'locale-changer',
  data () {
    return {
        langs: [ 
          {short:'en', full:'English'}, 
          {short:'de', full:'Deutsch'}, 
          {short:'bg', full:'Български'}
        ]
      }
  }
}
</script>