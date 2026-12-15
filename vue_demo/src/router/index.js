

import { createRouter, createWebHistory } from 'vue-router';
import StudentLogin from '../views/StudentLogin.vue';
import HelloWorld from '../views/HelloWorld.vue';
import FacultyView from '../views/FacultyView.vue' 


// Map application URLs to the login, student, and faculty screens.
const routes = [
  {
    path: '/',
    name: 'Login',
    component: StudentLogin
  },
  {
    path: '/helloworld',
    name: 'HelloWorld',
    component: HelloWorld
  },
  {
  path: '/faculty',
  name: 'Faculty',
  component: FacultyView
  }
];
const router = createRouter({
  history: createWebHistory(),
  routes
});
// Export the configured router for registration by the root application.
export default router;
