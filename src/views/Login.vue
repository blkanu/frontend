<template>
  <div class="auth-wrapper auth-v2">
    <b-row :class="{ 'saydamlik': waitRes }" class="auth-inner m-0">
      <!-- Left Text-->
      <b-col class="d-none d-lg-flex align-items-center" lg="8"
             style="display:flex; justify-content: center; align-items: center;">
        <div class="d-lg-flex align-items-center justify-content-center px-5">
          <b-img :src="imgUrl" alt="Login V2" fluid style="width: 800px;"/>
        </div>
      </b-col>
      <!-- /Left Text-->

      <!-- Login-->
      <b-col class="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4">
        <b-col class="px-xl-2 mx-auto" lg="12" md="6" sm="8">
          <b-card-title class="font-weight-bold mb-1" title-tag="h2">
            SUBÜ Base
          </b-card-title>

          <!-- form -->
          <validation-observer ref="loginValidation">
            <b-form class="auth-login-form mt-2" @submit.prevent>
              <!-- email -->
              <b-form-group label="Kullanıcı Adı" label-for="login-email">
                <validation-provider #default="{ errors }" name="Kullanıcı Adı" rules="required">
                  <b-form-input id="login-email" v-model="userEmail" :state="errors.length > 0 ? false : null"
                                name="login-email"
                                placeholder="Kullanıcı Adınız"/>
                  <small class="text-danger">{{ errors[0] }}</small>
                </validation-provider>
              </b-form-group>

              <!-- forgot password -->
              <b-form-group>
                <div class="d-flex justify-content-between">
                  <label for="login-password">Şifre</label>
                </div>
                <validation-provider #default="{ errors }" name="Şifre" rules="required">
                  <b-input-group :class="errors.length > 0 ? 'is-invalid' : null" class="input-group-merge">
                    <b-form-input id="login-password" v-model="password" :state="errors.length > 0 ? false : null"
                                  :type="passwordFieldType" class="form-control-merge" name="login-password"
                                  placeholder="············"/>
                    <b-input-group-append is-text>
                      <feather-icon :icon="passwordToggleIcon" class="cursor-pointer"
                                    @click="togglePasswordVisibility"/>
                    </b-input-group-append>
                  </b-input-group>
                  <small class="text-danger">{{ errors[0] }}</small>
                </validation-provider>
              </b-form-group>

              <!-- submit buttons -->
              <b-button block type="submit" variant="primary" @click="validationForm">
                Giriş Yap
              </b-button>
            </b-form>
          </validation-observer>

        </b-col>
      </b-col>
      <!-- /Login-->
    </b-row>
    <div v-if="waitRes" class="container">
      <div class="centered-item">
        <div class="text-center mb-2">
          <b-spinner label="Large Spinner" style="width: 3rem; height: 3rem;" type="grow"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable global-require */
import {ValidationObserver, ValidationProvider} from 'vee-validate'
import {
  BButton,
  BCardTitle,
  BCol,
  BForm,
  BFormGroup,
  BFormInput,
  BImg,
  BInputGroup,
  BInputGroupAppend,
  BRow,
  BSpinner
} from 'bootstrap-vue'
import {email, required} from '@validations'
import {togglePasswordVisibility} from '@core/mixins/ui/forms'
import store from '@/store/index'
import axios from 'axios'
import AES_CBC from '@/libs/aes-cbc.js'
import vSelect from "vue-select";

export default {
  components: {
    BRow,
    BCol,
    BFormGroup,
    BFormInput,
    BInputGroupAppend,
    BInputGroup,
    BCardTitle,
    BImg,
    BForm,
    BSpinner,
    vSelect,
    BButton,
    ValidationProvider,
    ValidationObserver,
  },
  mixins: [togglePasswordVisibility],
  data() {
    return {
      status: '',
      password: '',
      userEmail: '',
      waitRes: false,
      sideImg: require('@/assets/images/pages/logosubu.svg'),
      required,
      email,
    }
  },
  computed: {
    passwordToggleIcon() {
      return this.passwordFieldType === 'password' ? 'EyeIcon' : 'EyeOffIcon'
    },
    imgUrl() {
      if (store.state.appConfig.layout.skin === 'dark') {
        // eslint-disable-next-line vue/no-side-effects-in-computed-properties
        this.sideImg = require('@/assets/images/pages/logosubu.svg')
        return this.sideImg
      }
      return this.sideImg
    },
  },
  methods: {
    validationForm() {
      this.$refs.loginValidation.validate()
          .then(success => {
            if (success) {
              this.waitRes = true
              this.sendDataToApi()
            }
          })
    },
    async sendDataToApi() {
      await axios.post('/Auth/Login', {
        username: this.userEmail,
        password: this.password,
      })
          .then(response => {
            this.$toastApiResponse(response.data)
            this.waitRes = false

            if (response.data.success) {
              let token = AES_CBC.encrypt(response.data.data)
              localStorage.setItem('userToken', token)
              axios.defaults.headers.common.Authorization = `Bearer ${response.data.data}`
              this.$store.dispatch('subu/changeToken', response.data.data)
              this.$router.push('/')
            }
          })
          .catch(error => {
            this.waitRes = false
            let jwtError = localStorage.getItem('JwtError')
            if (jwtError) {
              jwtError = JSON.parse(jwtError)
              this.$toastSubu(jwtError.message, 'danger')
            } else {
              this.$toastSubu('Bilgilerinizi kontrol edin.', 'danger')
            }
          })
      this.waitRes = false
    },
  },
  watch: {
  },
}
</script>

<style lang="scss">
@import '@core/scss/vue/pages/page-auth.scss';
@import '@core/scss/vue/libs/vue-select';

.container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  /* Sayfa yüksekliğine göre ayarlayın */
}

.centered-item {
  text-align: center;
}

.saydamlik {
  opacity: 0.5;
}
</style>
