

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'


// Example Pinia store exposing a counter, its derived value, and an action.
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})
