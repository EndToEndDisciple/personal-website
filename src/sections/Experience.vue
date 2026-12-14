<template>
    <SectionBase>
        <template #header>
            <div id="experience" class="text-headline-small text-sm-headline-large">
        <span class="text-blue">02.</span>
        {{$t('exp.done')}}
      </div>
        </template>
        <template #content>
            <ExperienceList/>
        </template>
    </SectionBase>
</template>
<script>
import SectionBase from '@/sections/SectionBase.vue';
import ExperienceList from '@/components/ExperienceList.vue';

export default {
    name:"Experience",
    components : {
        SectionBase,
        ExperienceList
    }
}
</script>