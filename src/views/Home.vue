<template>
  <div>
    <b-card>
      {{ token }}
    </b-card>
    <b-card>
      {{ roleNames }}
    </b-card>
  </div>
</template>

<script>
import {BCard, BCardTitle, BCol, BRow} from 'bootstrap-vue'
import {mapGetters} from "vuex";

export default {
  name: 'App',
  components: {
    BCol,
    BRow,
    BCard,
    BCardTitle
  },
  computed: {
    ...mapGetters({
      roleNames: 'subu/getRoleNames',
      token: 'subu/getToken',
    })
  },
}
</script>
