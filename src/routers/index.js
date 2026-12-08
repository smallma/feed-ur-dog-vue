import { createRouter, createWebHashHistory } from 'vue-router'
import Dogs from '@/modules/dogs/Dogs'
import Bulldog from '@/modules/dogs/pages/Bulldog'
import notFoundTemplate from '@/modules/dogs/components/notFoundTemplate'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: notFoundTemplate
    },
    {
      path: '/dogs',
      name: 'Dogs',
      component: Dogs,
      meta: { title: 'My Example App - Yay!' },
      children: [
        {
          path: 'bulldog',
          component: Bulldog,
          meta: { title: 'Feed Bulldog as fat as possible - Yay!' }
        },
        {
          path: ':pathMatch(.*)*',
          component: notFoundTemplate
        }
      ]
    },
    {
      path: '/:pathMatch(.*)*',
      component: notFoundTemplate
    }
  ]
})

router.afterEach((route) => {
  document.title = route.meta.title || 'feed-ur-dog-vue'
})

export default router
