<template>
  <div class="container mt-5">
    <h1 class="text-center mb-4">Online Survey System</h1>

    <div class="row">
      <div class="col-md-5">
        <SurveyForm @submitted="fetchData" />
      </div>

      <div class="col-md-7" v-if="surveyData.length > 0">
        <ChartsDisplay :data="surveyData" />
      </div>
    </div>

    <div class="row mt-5">
      <div class="col-12">
        <DataTable :data="surveyData" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue'
import axios from 'axios'
import SurveyForm from './components/SurveyForm.vue'
import ChartsDisplay from './components/ChartsDisplay.vue'
import DataTable from './components/DataTable.vue'
import 'bootstrap/dist/css/bootstrap.min.css'

const surveyData = ref([])

export type SurveyResponse = {
  ageGroup: number
  country: string
  faculty: string
  satisfaction: number
  comment?: string
}

const fetchData = async () => {
  const response = await axios.get('http://localhost:3000/api/surveys')
  surveyData.value = response.data
}

onBeforeMount(async () => {
  await fetchData()
})
</script>
