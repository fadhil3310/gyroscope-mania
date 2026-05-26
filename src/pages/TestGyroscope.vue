<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const x = ref<number | null>(0)
const y = ref<number | null>(0)
const z = ref<number | null>(0)
const errorMsg = ref<string | null>(null)

let gyroscope: Gyroscope | null = null

onMounted(() => {
  if ('Gyroscope' in window) {
    try {
      gyroscope = new Gyroscope({ frequency: 60 })

      gyroscope.addEventListener('reading', () => {
        x.value += gyroscope?.x ?? 0
        y.value += gyroscope?.y ?? 0
        z.value += gyroscope?.z ?? 0
      })

      gyroscope.addEventListener('error', (event: any) => {
        errorMsg.value = `Gyroscope error: ${event.error.name}`
      })

      gyroscope.start()
    } catch (err: any) {
      errorMsg.value = err.message
    }
  } else {
    errorMsg.value = 'Gyroscope API is not supported by this browser.'
  }
})

// 4. Clean up when the component is destroyed
onUnmounted(() => {
  if (gyroscope) {
    gyroscope.stop()
  }
})

</script>

<style scoped>
.container {
  perspective: 400px;
}

.plane {
  width: 40px;
  height: 40px;
  background-color: blue;
}
</style>

<template>
  <div>
    <h3>Gyroscope Data</h3>
    <div v-if="errorMsg" style="color: red;">
      {{ errorMsg }}
    </div>
    <div v-else class="container">
      <p>X-axis (Roll): {{ x?.toFixed(2) }}</p>
      <p>Y-axis (Pitch): {{ y?.toFixed(2) }}</p>
      <p>Z-axis (Yaw): {{ z?.toFixed(2) }}</p>

      <div class="plane" :style="{ transform: `rotateX(${x!}deg) rotateY(${y!}deg) rotateZ(${z!}deg)` }">

      </div>
    </div>
  </div>
</template>
