import { createStore } from 'vuex';

import dog from './dog';

export default createStore({
  modules: {
    dog,
  }
});
