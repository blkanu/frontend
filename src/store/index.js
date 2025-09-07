import Vue from 'vue'
import Vuex from 'vuex'

// Modules
import app from './app'
import appConfig from './app-config'
import verticalMenu from './vertical-menu'
import subu from './subu'
import modal from './modal'

import auth from './modules/auth';
import meetings from './modules/meetings';
import rooms from './modules/rooms';
import users from './modules/users';
import timeSlots from './modules/timeSlots';
import specialDays from './modules/specialDays';
import decisions from './modules/decisions';

import mailSettings from './modules/mailSettings';


Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    app,
    appConfig,
    verticalMenu,
    subu,
    modal,
    auth,
    meetings,
    rooms,
    users,
    timeSlots,
    specialDays,
    decisions,
    
    mailSettings

  },
  strict: process.env.DEV,
})
