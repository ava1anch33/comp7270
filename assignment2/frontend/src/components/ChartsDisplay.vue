<template>
  <div class="row">
    <div class="col-12 mb-4">
      <div class="card shadow-sm border-0">
        <div class="card-body">
          <h5 class="card-title fw-bold text-primary">Responses by Faculty</h5>
          <apexchart
            type="bar"
            height="300"
            :options="facultyOptions"
            :series="facultySeries"
          ></apexchart>
        </div>
      </div>
    </div>

    <div class="col-md-6 mb-4">
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body">
          <h5 class="card-title fw-bold text-success">Overall Satisfaction (1-5)</h5>
          <apexchart
            type="pie"
            height="280"
            :options="satisfactionOptions"
            :series="satisfactionSeries"
          ></apexchart>
        </div>
      </div>
    </div>

    <div class="col-md-6 mb-4">
      <div class="card shadow-sm border-0 h-100">
        <div class="card-body">
          <h5 class="card-title fw-bold text-info">Age Demographics</h5>
          <apexchart
            type="donut"
            height="280"
            :options="ageOptions"
            :series="ageSeries"
          ></apexchart>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SurveyResponse } from '@/App.vue'
import { computed } from 'vue'

const props = defineProps<{
  data: SurveyResponse[]
}>()

const getCounts = (key: keyof SurveyResponse) => {
  return props.data.reduce(
    (acc, item) => {
      const val = item[key]!
      acc[val] = (acc[val] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )
}

const facultyData = computed(() => getCounts('faculty'))
const facultySeries = computed(() => [
  {
    name: 'Responses',
    data: Object.values(facultyData.value),
  },
])
const facultyOptions = computed(() => ({
  chart: { id: 'faculty-bar' },
  xaxis: { categories: Object.keys(facultyData.value) },
  plotOptions: { bar: { horizontal: true, distributed: true } },
  colors: ['#33b2df', '#546E7A', '#d4526e', '#13d8aa', '#A5978B'],
}))

const satData = computed(() => getCounts('satisfaction'))
const satisfactionSeries = computed(() => Object.values(satData.value))
const satisfactionOptions = computed(() => ({
  labels: Object.keys(satData.value).map((k) => `Rating: ${k}`),
  legend: { position: 'bottom' },
  responsive: [{ breakpoint: 480, options: { chart: { width: 200 } } }],
}))

const ageData = computed(() => getCounts('ageGroup'))
const ageSeries = computed(() => Object.values(ageData.value))
const ageOptions = computed(() => ({
  labels: Object.keys(ageData.value),
  plotOptions: { pie: { donut: { size: '65%' } } },
  legend: { position: 'bottom' },
}))
</script>
