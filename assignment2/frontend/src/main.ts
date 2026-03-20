import { createApp } from 'vue'
import App from './App.vue'

import 'bootstrap/dist/css/bootstrap.min.css'

import VueApexCharts from 'vue3-apexcharts'
import { createOruga } from '@oruga-ui/oruga-next'

const oruga = createOruga()
const app = createApp(App)
app.use(VueApexCharts)
app.use(oruga, {})

app.mount('#app')
