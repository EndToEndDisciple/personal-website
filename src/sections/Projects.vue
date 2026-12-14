<template>
  <SectionBase>
    <template #header>
      <div id="projects" class="text-headline-small text-sm-headline-large">
        <span class="text-blue"> 03. </span>
        {{$t('proj.title')}}
      </div>
    </template>
    <template #content>
      <v-row>
        <v-col cols="12" md="7">
          <v-list class="content-list projects-list" lines="three" bg-color="transparent">

              <v-list-item>
              <template #prepend>
                <v-avatar size="40" color="transparent"><v-icon>fa:fas fa-folder-open</v-icon></v-avatar>
              </template>
                 <v-list-item-title class="text-blue text-wrap">{{$t('proj.proj.pqc.title')}}</v-list-item-title>
                 <v-list-item-subtitle class="text-wrap">{{$t('proj.proj.pqc.assoc')}}</v-list-item-subtitle>
                 <div class="text-body-small text-wrap" style="padding-top:5px">{{$t('proj.proj.pqc.desc')}}</div>
                 <div class="text-body-small text-wrap"><div><b>{{$t('proj.proj.used')}}</b>{{$t('proj.proj.pqc.tools')}}</div></div>
            </v-list-item>

            <v-list-item>
              <template #prepend>
                <v-avatar size="40" color="transparent"><v-icon>fa:fas fa-folder-open</v-icon></v-avatar>
              </template>
                 <v-list-item-title class="text-blue text-wrap">{{$t('proj.proj.homeserver.title')}}</v-list-item-title>
                 <v-list-item-subtitle class="text-wrap">{{$t('proj.proj.homeserver.assoc')}}</v-list-item-subtitle>
                 <div class="text-body-small text-wrap" style="padding-top:5px">{{$t('proj.proj.homeserver.desc')}}</div>
                 <div class="text-body-small text-wrap"><div><b>{{$t('proj.proj.used')}}</b>{{$t('proj.proj.homeserver.tools')}}</div></div>
            </v-list-item>

            <v-list-item>
              <template #prepend>
                <v-avatar size="40" color="transparent"><v-icon>fa:fas fa-folder-open</v-icon></v-avatar>
              </template>
                 <v-list-item-title class="text-blue text-wrap">{{$t('proj.proj.pear.title')}}</v-list-item-title>
                 <v-list-item-subtitle class="text-wrap">{{$t('proj.proj.pear.assoc')}}</v-list-item-subtitle>
                 <div class="text-body-small text-wrap" style="padding-top:5px">{{$t('proj.proj.pear.desc')}}</div>
                 <div class="text-body-small text-wrap"><div><b>{{$t('proj.proj.used')}}</b>{{$t('proj.proj.pear.tools')}}</div></div>
            </v-list-item>

            <v-list-item>
              <template #prepend>
                <v-avatar size="40" color="transparent"><v-icon>fa:fas fa-folder-open</v-icon></v-avatar>
              </template>
                 <v-list-item-title class="text-blue text-wrap">{{$t('proj.proj.kittn.title')}}</v-list-item-title>
                 <v-list-item-subtitle class="text-wrap">{{$t('proj.proj.kittn.assoc')}}</v-list-item-subtitle>
                 <div class="text-body-small text-wrap" style="padding-top:5px">{{$t('proj.proj.kittn.desc')}}</div>
                 <div class="text-body-small text-wrap"><div><b>{{$t('proj.proj.used')}}</b>{{$t('proj.proj.kittn.tools')}}</div></div>
            </v-list-item>

          </v-list>
        </v-col>
        <v-col cols="12" md="5" class="px-sm-8 px-md-0 pt-16 mt-5 pl-10 pr-10">
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-2' : 'bg-grey-lighten-2'">
            <v-col
              cols="2" sm="1" md="1" lg="1"
              class="skill-header-container d-flex flex-column align-center justify-center"
              :class="isDark ? 'bg-blue-darken-3' : 'bg-blue-lighten-1'"
            >
              <div class="skill-header">Front-End</div>
            </v-col>
            <v-col class="skill-container">
              <div class="skill">
                <a class="skill-link" 
                target = "_blank"
                href="https://softuni.bg/Certificates/Details/50411/66b7c884" 
                :title="$t('proj.skil.front-end.js')">
                <span :class="isDark ? 'text-white' : 'text-black'">JavaScript</span></a>
              </div>
              <div class="skill">
                <a class="skill-link" 
                target = "_blank"
                href="https://github.com/Radotornado/personal-website" 
                :title="$t('proj.skil.front-end.vue')">
                <span :class="isDark ? 'text-white' : 'text-black'">Vue.js</span></a>
               </div>
              <div class="skill">
                <a class="skill-link" 
                target = "_blank"
                href="https://github.com/Radotornado/Kitten-me" 
                :title="$t('proj.skil.front-end.react')">
                <span :class="isDark ? 'text-white' : 'text-black'">React</span></a>
               </div>
               <div class="skill">
                <a class="skill-link" 
                target = "_blank"
                href="https://github.com/Radotornado/Homie-Home-Automation" 
                :title="$t('proj.skil.front-end.html5')">
                <span :class="isDark ? 'text-white' : 'text-black'">HTML5</span></a>
               </div>
               <div class="skill">
                <a class="skill-link" 
                target = "_blank"
                href="https://softuni.bg/certificates/details/24652/e2505e86" 
                :title="$t('proj.skil.front-end.react')">
                <span :class="isDark ? 'text-white' : 'text-black'">CSS</span></a>
               </div>
            </v-col>
          </v-row>
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-1' : 'bg-grey-lighten-3'">
            <v-col cols="2" sm="1" md="1" lg="1" class="skill-header-container" :class="isDark ? 'bg-blue-darken-1' : 'bg-blue-lighten-2'">
              <div class="skill-header">Server-rendered</div>
            </v-col>
            <v-col class="skill-container">
              <div class="skill">
                <a class="skill-link" 
                target = "_blank"
                href="https://github.com/Radotornado/GiiMMS" 
                :title="$t('proj.skil.server.thy')">
                <span :class="isDark ? 'text-white' : 'text-black'">Thymeleaf</span></a>
               </div>
               <div class="skill">
                <a class="skill-link" 
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Primefaces</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Omnifaces</span></a>
               </div>
            </v-col>
          </v-row>
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-2' : 'bg-grey-lighten-2'">
            <v-col cols="2" sm="1" md="1" lg="1" class="skill-header-container" :class="isDark ? 'bg-blue-darken-3' : 'bg-blue-lighten-1'">
              <div class="skill-header">Back-end</div>
            </v-col>
            <v-col class="skill-container">
              <div class="skill">
                <a class="skill-link"
                href="https://github.com/Radotornado/GiiMMS" 
                :title="$t('proj.skil.back-end.spring')">
                <span :class="isDark ? 'text-white' : 'text-black'">Spring Boot</span></a>
               </div> 
              <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.back-end.spring')">
                <span :class="isDark ? 'text-white' : 'text-black'">Reactor</span></a>
               </div> 
               <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Liferay</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="https://softuni.bg/Certificates/Details/57961/7559d8ef" 
                :title="$t('proj.skil.back-end.js')">
                <span :class="isDark ? 'text-white' : 'text-black'">JavaScript</span></a>
               </div>
            </v-col>
          </v-row>
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-1' : 'bg-grey-lighten-3'">
            <v-col cols="2" sm="1" md="1" lg="1" class="skill-header-container" :class="isDark ? 'bg-blue-darken-1' : 'bg-blue-lighten-2'">
              <div class="skill-header">Storage</div>
            </v-col>
            <v-col class="skill-container">
               <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">PostgreSQL</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Flyway</span></a>
               </div>
              <div class="skill">
                <a class="skill-link"
                href="https://github.com/Radotornado/MSSQL" 
                :title="$t('proj.skil.db.mssql')">
                <span :class="isDark ? 'text-white' : 'text-black'">MSSQL</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="https://github.com/Radotornado/Kitten-me" 
                :title="$t('proj.skil.db.firebase')">
                <span :class="isDark ? 'text-white' : 'text-black'">Firebase</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="https://github.com/Radotornado/GiiMMS" 
                :title="$t('proj.skil.db.jpa')">
                <span :class="isDark ? 'text-white' : 'text-black'">JPA</span></a>
               </div>
            </v-col>
          </v-row>
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-2' : 'bg-grey-lighten-2'">
            <v-col cols="2" sm="1" md="1" lg="1" class="skill-header-container" :class="isDark ? 'bg-blue-darken-3' : 'bg-blue-lighten-1'">
              <div class="skill-header">DevOps</div>
            </v-col>
            <v-col class="skill-container">
               <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">Kubernetes</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">Docker</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">Helm</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">Harbor</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">Jenkins</span></a>
               </div>
              <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">Zephyr</span></a>
               </div>
              <div class="skill">
                <a class="skill-link"
                href="#projects"
                :title="$t('proj.skil.tools.devops')">
                <span :class="isDark ? 'text-white' : 'text-black'">ArgoCD</span></a>
               </div>
            </v-col>
          </v-row>
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-1' : 'bg-grey-lighten-3'">
            <v-col cols="2" sm="1" md="1" lg="1" class="skill-header-container" :class="isDark ? 'bg-blue-darken-1' : 'bg-blue-lighten-2'">
              <div class="skill-header">Testing</div>
            </v-col>
            <v-col class="skill-container">
              <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Zephyr</span></a>
               </div>
              <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Mockito</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">JUnit</span></a>
               </div>
               <div class="skill">
                <a class="skill-link"
                href="#projects" 
                :title="$t('proj.skil.private')">
                <span :class="isDark ? 'text-white' : 'text-black'">Jacoco</span></a>
               </div>
            </v-col>
          </v-row>
          <v-row class="skill-group-container" :class="isDark ? 'bg-grey-darken-2' : 'bg-grey-lighten-2'">
            <v-col cols="2" sm="1" md="1" lg="1" class="skill-header-container" :class="isDark ? 'bg-blue-darken-3' : 'bg-blue-lighten-1'">
              <div class="skill-header">Skills</div>
            </v-col>
            <v-col class="skill-container">
              <div class="skill">
                <a class="skill-link"
                href="https://github.com/Radotornado/" 
                :title="$t('proj.skil.skills.git')">
                <span :class="isDark ? 'text-white' : 'text-black'">git</span></a>
               </div>
              <div class="skill" :class="isDark ? 'text-white' : 'text-black'">VSCode</div>
              <div class="skill" :class="isDark ? 'text-white' : 'text-black'">IntelliJ</div>
              <div class="skill" :class="isDark ? 'text-white' : 'text-black'">Selenium</div>
              <div class="skill" :class="isDark ? 'text-white' : 'text-black'">Photoshop</div>
              <div class="skill" :class="isDark ? 'text-white' : 'text-black'">FTP</div>
              <div class="skill" :class="isDark ? 'text-white' : 'text-black'">Responsive Design</div>
              <div class="skill">
              <a class="skill-link"
                href="https://learndigital.withgoogle.com/digitalworkshop-eu/validate-certificate-code" 
                :title="$t('proj.skil.skills.dig-mar')">
                <span :class="isDark ? 'text-white' : 'text-black'">Digital Marketing</span></a>
              </div>
              <div class="skill">
              <a class="skill-link"
                href="http://mandev.net/files/uni_Agile.pdf"
                target="_blank"
                :title="$t('proj.skil.skills.agile')">
                <span :class="isDark ? 'text-white' : 'text-black'">Agile</span></a>
              </div>
              <div class="skill">
              <a class="skill-link"
                href="https://github.com/Radotornado/SuperMarioStepperMotor" 
                :title="$t('proj.skil.skills.mario')">
                <span :class="isDark ? 'text-white' : 'text-black'">Arduino</span></a>
              </div>
              <div class="skill">
              <a class="skill-link"
                href="https://github.com/Radotornado/Kitten-me" 
                :title="$t('proj.skil.skills.restapi')">
                <span :class="isDark ? 'text-white' : 'text-black'">REST API</span></a>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </template>
  </SectionBase>
</template>
<style>
.projects-list .v-list-item-title {
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: .0125em;
}

.projects-list .v-list-item-subtitle {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  opacity: 1;
  line-height: 1.2;
  letter-spacing: normal;
}

.projects-list .v-list-item__content > :not(:last-child) {
  margin-bottom: 2px;
}

.projects-list .text-body-small {
  padding-bottom: 12px;
}

.projects-list .text-body-small > div {
  line-height: 1.1;
}

.skill-group-container {
  min-height: 100px;
  display: flex;
  flex-direction: row;
  color: rgba(0, 0, 0, 0.54);
}
.skill-header-container {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center !important;
  align-items: center !important;
}
.skill-header {
  position: relative;
  color: white;
  font-weight: bold;
  transform: rotate(270deg);
  display: block;
  width: 80px;
  text-align: center;
  font-size: 14px;
}
.skill-container {
  align-self: center;
}
.skill {
  display: inline-block;
  padding: 5px;
  margin: 5px;
  background-color: transparent;
  font-size: 1em;
}

.skill-link span {
    text-decoration: none;
}
</style>
<script>
import SectionBase from "@/sections/SectionBase.vue";

export default {
  name: "Projects",
  components: {
    SectionBase
  },
  props: { isDark: Boolean }
  };
</script>