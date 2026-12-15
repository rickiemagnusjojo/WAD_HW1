import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PostView from '@/views/PostView.vue'
import AddPostView from '@/views/AddPostView.vue'
import SignUpView from '@/views/SignUpView.vue'
import LoginView from '@/views/LoginView.vue'
import ContactsView from '@/views/ContactsView.vue'
import auth from '../auth'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true }
  },
  {
    path: '/addpost',
    name: 'addpost',
    component: AddPostView,
    meta: { requiresAuth: true }
  },
  {
    path: "/post/:id",
    name: "Post",
    component: PostView,
    meta: { requiresAuth: true }
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignUpView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: ContactsView
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

// Before every navigation: protected pages need a valid JWT, otherwise go to login
router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    const authenticated = await auth.authenticated();
    if (!authenticated) {
      return { name: 'login' };
    }
  }
});

export default router