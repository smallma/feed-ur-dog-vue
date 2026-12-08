<template>
  <div class="control_item birthdate">
    <i class="item_icon fas fa-birthday-cake"></i>
    <p class="item_text">{{ $t("message.dog.birthday")}}</p>
    <date-pick v-model:value="inputDate" value-type="format" format="YYYY-MM-DD" :clearable="false" />
  </div>
</template>

<script>
  import { mapMutations } from 'vuex';

  import DatePick from 'vue-datepicker-next';
  import 'vue-datepicker-next/index.css';

  export default {
    name: 'birthdate',
    components: {DatePick},
    computed: {
      inputDate: {
        get() {
          const [year, month, day] = this.$store.state.dog.birthdate.split('-');
          return [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-');
        },
        set(value) {
          this.setBirth(value);
        }
      }
    },
    methods: {
      ...mapMutations('dog', [
          'setBirth'
        ])
    }
  }
</script>

<style lang="scss" >
.birthdate {
  input {
    cursor: pointer;
    padding: 0 !important;
    width: 200px;
    height: 200px;
    color: transparent;
    background-color: transparent;
    border: 0;
  }

  .vdpClearInput {
    display: none;
  }

}
</style>
