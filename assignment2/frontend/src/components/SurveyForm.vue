<template>
  <div class="card shadow-sm border-0 mb-4">
    <div class="card-header bg-dark text-white py-3">
      <h5 class="mb-0">University Experience Survey</h5>
    </div>
    <div class="card-body p-4">
      <form @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label fw-bold">Faculty</label>
          <select class="form-select" v-model="formData.faculty" required>
            <option value="" disabled>Select your faculty</option>
            <option>Social Sciences</option>
            <option>Arts</option>
            <option>Business</option>
            <option>Engineering</option>
            <option>Science</option>
          </select>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Age Group</label>
          <div class="d-flex flex-wrap gap-3">
            <div v-for="group in ageGroups" :key="group" class="form-check">
              <input
                class="form-check-input"
                type="radio"
                :id="group"
                :value="group"
                v-model="formData.ageGroup"
                required
              />
              <label class="form-check-label" :for="group">{{ group }}</label>
            </div>
          </div>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Overall Satisfaction (1-5)</label>
          <div class="range-container d-flex align-items-center gap-3">
            <span class="text-muted">1</span>
            <input
              type="range"
              class="form-range"
              min="1"
              max="5"
              step="1"
              v-model.number="formData.satisfaction"
            />
            <span class="badge bg-primary fs-6">{{ formData.satisfaction }}</span>
          </div>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Country/Region</label>
          <select class="form-select" v-model="formData.country" required>
            <option value="" disabled>Select your Country</option>
            <option value="HK">Hong Kong, China</option>
            <option value="CN">Mainland, China</option>
            <option value="TW">Taiwan, China</option>
            <option value="MY">Malaysia</option>
            <option value="ID">Indonesia</option>
            <option value="VN">Vietnam</option>
            <option value="IN">India</option>
            <option value="KR">South Korea</option>
            <option value="JP">Japan</option>
            <option value="SG">Singapore</option>
            <option value="PH">Philippines</option>
            <option value="TH">Thailand</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div class="mb-4">
          <label class="form-label fw-bold">Additional Comments</label>
          <textarea
            class="form-control"
            v-model="formData.comment"
            rows="3"
            placeholder="Tell us more..."
          ></textarea>
        </div>

        <button type="submit" class="btn btn-primary w-100 py-2 fw-bold" :disabled="loading">
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          {{ loading ? 'Submitting...' : 'Submit Response' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const emit = defineEmits(['submitted'])

const ageGroups = ['Under 18', '18-24', '25-34', '35-44', '45+']
const loading = ref(false)

const formData = ref({
  ageGroup: '',
  faculty: '',
  satisfaction: 3,
  country: '',
  comment: '',
})

const handleSubmit = async () => {
  loading.value = true
  try {
    await axios.post('http://localhost:3000/api/surveys', {
      ...formData.value,
      submittedAt: new Date(),
    })

    formData.value = {
      ageGroup: '',
      faculty: '',
      satisfaction: 3,
      country: '',
      comment: '',
    }

    alert('Submission successful!')
    emit('submitted')
  } catch (error) {
    console.error('Submission failed:', error)
    alert('Error submitting survey. Please check your backend connection.')
  } finally {
    loading.value = false
  }
}
</script>
