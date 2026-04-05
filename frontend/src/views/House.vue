<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">គ្រប់គ្រងផ្ទះ</h1>
      <button @click="showModal = true"
        class="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 0 640 640" fill="white">
          <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/>
        </svg>
        បន្ថែមផ្ទះ
      </button>
    </div>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-100 text-gray-600">
          <tr>
            <th class="text-left px-4 py-3">#</th>
            <th class="text-left px-4 py-3">ឈ្មោះ</th>
            <th class="text-left px-4 py-3">លេខបន្ទប់</th>
            <th class="text-left px-4 py-3">អាសយដ្ឋាន</th>
            <th class="text-left px-4 py-3">តម្លៃ/ខែ</th>
            <th class="text-left px-4 py-3">ស្ថានភាព</th>
            <th class="text-left px-4 py-3">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="7" class="text-center py-6 text-gray-400">កំពុងផ្ទុក...</td>
          </tr>
          <tr v-else-if="houses.length === 0">
            <td colspan="7" class="text-center py-6 text-gray-400">មិនមានផ្ទះ</td>
          </tr>
          <tr v-for="(house, index) in houses" :key="house.id" class="border-t hover:bg-gray-50">
            <td class="px-4 py-3">{{ index + 1 }}</td>
            <td class="px-4 py-3 font-medium">{{ house.name }}</td>
            <td class="px-4 py-3">{{ house.room_number }}</td>
            <td class="px-4 py-3">{{ house.address || '—' }}</td>
            <td class="px-4 py-3">${{ house.price }}</td>
            <td class="px-4 py-3">
              <span :class="house.status === 'available'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'"
                class="px-2 py-1 rounded-full text-xs font-medium">
                {{ house.status === 'available' ? '🟢 ទំនេរ' : '🔴 មានអ្នករស់នៅ' }}
              </span>
            </td>
            <td class="px-4 py-3">
              <button @click="openEdit(house)" class="text-blue-600 hover:underline text-xs mr-2">កែ</button>
              <button @click="toggleStatus(house)"
                class="text-yellow-600 hover:underline text-xs">
                {{ house.status === 'available' ? 'កំណត់ជាមានអ្នករស់នៅ' : 'កំណត់ជាទំនេរ' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-bold">{{ editMode ? 'កែផ្ទះ' : 'បន្ថែមផ្ទះ' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-black text-xl">&times;</button>
        </div>
        <div class="space-y-3">
          <div>
            <label class="block text-sm mb-1">ឈ្មោះផ្ទះ</label>
            <input v-model="form.name" type="text"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">លេខបន្ទប់</label>
            <input v-model="form.room_number" type="text"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">អាសយដ្ឋាន</label>
            <input v-model="form.address" type="text"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">តម្លៃ/ខែ ($)</label>
            <input v-model="form.price" type="number"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">ស្ថានភាព</label>
            <select v-model="form.status"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="available">ទំនេរ</option>
              <option value="occupied">មានអ្នករស់នៅ</option>
            </select>
          </div>
          <div>
            <label class="block text-sm mb-1">ព័ត៌មានបន្ថែម</label>
            <textarea v-model="form.description" rows="2"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"></textarea>
          </div>
        </div>
        <p v-if="errorMsg" class="text-red-500 text-sm mt-3">{{ errorMsg }}</p>
        <div class="flex gap-3 mt-5">
          <button @click="closeModal"
            class="flex-1 border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-100">បោះបង់</button>
          <button @click="submitForm" :disabled="submitting"
            class="flex-1 bg-black text-white rounded-lg py-2 text-sm hover:bg-gray-800">
            {{ submitting ? 'កំពុងរក្សាទុក...' : 'រក្សាទុក' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import axios from '../axios'

const houses    = ref([])
const loading   = ref(false)
const showModal = ref(false)
const editMode  = ref(false)
const submitting = ref(false)
const errorMsg  = ref('')
const editId    = ref(null)

const form = reactive({
  name: '', room_number: '', address: '',
  price: '', status: 'available', description: ''
})

function resetForm() {
  form.name = ''; form.room_number = ''; form.address = ''
  form.price = ''; form.status = 'available'; form.description = ''
  errorMsg.value = ''; editId.value = null
}

function closeModal() {
  showModal.value = false; editMode.value = false; resetForm()
}

function openEdit(house) {
  editMode.value = true; showModal.value = true; editId.value = house.id
  form.name = house.name; form.room_number = house.room_number
  form.address = house.address || ''; form.price = house.price
  form.status = house.status; form.description = house.description || ''
}

async function fetchHouses() {
  loading.value = true
  try { const res = await axios.get('/house'); houses.value = res.data }
  catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function submitForm() {
  submitting.value = true; errorMsg.value = ''
  try {
    if (editMode.value) await axios.put(`/house/${editId.value}`, { ...form })
    else await axios.post('/house', { ...form })
    await fetchHouses(); closeModal()
  } catch (e) {
    errorMsg.value = e.response?.data?.message || 'មានបញ្ហា សូមព្យាយាមម្តងទៀត'
  } finally { submitting.value = false }
}

async function toggleStatus(house) {
  const newStatus = house.status === 'available' ? 'occupied' : 'available'
  try { await axios.put(`/house/${house.id}`, { status: newStatus }); await fetchHouses() }
  catch (e) { alert('មិនអាចផ្លាស់ប្តូរស្ថានភាព') }
}

onMounted(fetchHouses)
</script>