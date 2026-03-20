<template>
  <div class="card shadow-sm mt-4 mb-5">
    <div class="card-header bg-secondary text-white">
      <h4 class="mb-0">Survey Responses Data</h4>
    </div>
    <div class="card-body">
      <div class="mb-3">
        <input
          type="text"
          class="form-control"
          v-model="searchQuery"
          placeholder="Search by name, framework or satisfaction..."
        />
      </div>

      <o-table :data="filteredData" paginated per-page="10" hoverable>
        <o-table-column field="ageGroup" label="ageGroup" v-slot="props">
          {{ props.row.ageGroup }}
        </o-table-column>

        <o-table-column field="faculty" label="faculty" v-slot="props">
          {{ props.row.faculty }}
        </o-table-column>

        <o-table-column field="country" label="country" v-slot="props">
          {{ formatCountry(props.row.country) }}
        </o-table-column>

        <o-table-column field="satisfaction" label="Satisfaction" v-slot="props">
          <span
            :class="{
              'badge bg-success': props.row.satisfaction === 5,
              'badge bg-warning text-dark': props.row.satisfaction > 2,
              'badge bg-danger': props.row.satisfaction <= 2,
            }"
          >
            {{ props.row.satisfaction }}
          </span>
        </o-table-column>

        <o-table-column field="comment" label="comment" numeric v-slot="props">
          {{ props.row.comment }}
        </o-table-column>

        <template #empty>
          <div class="text-center text-muted py-3">No records found.</div>
        </template>
      </o-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { OTableColumn, OTable } from '@oruga-ui/oruga-next'

const props = defineProps({
  data: {
    type: Array,
    required: true,
  },
})

const searchQuery = ref('')

const countryMap = {
  HK: 'Hong Kong, China',
  CN: 'Mainland, China',
  TW: 'Taiwan, China',
  MY: 'Malaysia',
  ID: 'Indonesia',
  VN: 'Vietnam',
  IN: 'India',
  KR: 'South Korea',
  JP: 'Japan',
  SG: 'Singapore',
  PH: 'Philippines',
  TH: 'Thailand',
  OTHER: 'Other',
}

function formatCountry(code: keyof typeof countryMap) {
  return countryMap[code] || code
}

const filteredData = computed(() => {
  if (!searchQuery.value) return props.data

  const query = searchQuery.value.toLowerCase()
  return props.data.filter((row: any) => {
    return (
      (row.faculty && row.faculty.toLowerCase().includes(query)) ||
      (row.satisfaction && row.satisfaction === Number(query)) ||
      (row.comment && row.comment.toLowerCase().includes(query))
    )
  })
})
</script>
