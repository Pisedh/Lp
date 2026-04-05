<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">គ្រប់គ្រងកិច្ចសន្យាជួល</h1>
      <button @click="showModal = true"
        class="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 0 640 640" fill="white">
          <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/>
        </svg>
        បន្ថែមកិច្ចសន្យា
      </button>
    </div>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-100 text-gray-600">
          <tr>
            <th class="text-left px-4 py-3">#</th>
            <th class="text-left px-4 py-3">អ្នកជួល</th>
            <th class="text-left px-4 py-3">ផ្ទះ / បន្ទប់</th>
            <th class="text-left px-4 py-3">ថ្ងៃចាប់ផ្តើម</th>
            <th class="text-left px-4 py-3">ថ្ងៃបញ្ចប់</th>
            <th class="text-left px-4 py-3">តម្លៃ/ខែ</th>
            <th class="text-left px-4 py-3">ស្ថានភាព</th>
            <th class="text-left px-4 py-3">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="8" class="text-center py-6 text-gray-400">កំពុងផ្ទុក...</td>
          </tr>
          <tr v-else-if="rentals.length === 0">
            <td colspan="8" class="text-center py-6 text-gray-400">មិនមានកិច្ចសន្យា</td>
          </tr>
          <tr v-for="(rental, index) in rentals" :key="rental.id" class="border-t hover:bg-gray-50">
            <td class="px-4 py-3">{{ index + 1 }}</td>
            <td class="px-4 py-3">{{ rental.user?.name || '—' }}</td>
            <td class="px-4 py-3">{{ rental.house?.name }} ({{ rental.house?.room_number }})</td>
            <td class="px-4 py-3">{{ rental.start_date }}</td>
            <td class="px-4 py-3">{{ rental.end_date }}</td>
            <td class="px-4 py-3">${{ rental.rent_price }}</td>
            <td class="px-4 py-3">
              <span :class="{
                'bg-green-100 text-green-700': rental.status === 'active',
                'bg-gray-100 text-gray-600':   rental.status === 'expired',
                'bg-red-100 text-red-700':     rental.status === 'terminated',
              }" class="px-2 py-1 rounded-full text-xs font-medium">
                {{ statusLabel(rental.status) }}
              </span>
            </td>
            <td class="px-4 py-3">
              <button @click="openEdit(rental)" class="text-blue-600 hover:underline text-xs mr-2">កែ</button>
              <button @click="deleteRental(rental.id)" class="text-red-500 hover:underline text-xs">លុប</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-bold">{{ editMode ? 'កែកិច្ចសន្យា' : 'បន្ថែមកិច្ចសន្យា' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-black text-xl">&times;</button>
        </div>
        <div class="space-y-3">
          <div v-if="!editMode">
            <label class="block text-sm mb-1">អ្នកជួល</label>
            <select v-model="form.user_id"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="">— ជ្រើសអ្នកជួល —</option>
              <option v-for="u in renters" :key="u.id" :value="u.id">{{ u.name }} ({{ u.email }})</option>
            </select>
          </div>
          <div v-if="!editMode">
            <label class="block text-sm mb-1">ផ្ទះ</label>
            <select v-model="form.house_id"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="">— ជ្រើសផ្ទះ —</option>
              <option v-for="h in availableHouses" :key="h.id" :value="h.id">
                {{ h.name }} - បន្ទប់ {{ h.room_number }} (${{ h.price }})
              </option>
            </select>
          </div>
          <div>
            <label class="block text-sm mb-1">ថ្ងៃចាប់ផ្តើម</label>
            <input v-model="form.start_date" type="date"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">ថ្ងៃបញ្ចប់</label>
            <input v-model="form.end_date" type="date"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">តម្លៃ/ខែ ($)</label>
            <input v-model="form.rent_price" type="number"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div v-if="editMode">
            <label class="block text-sm mb-1">ស្ថានភាព</label>
            <select v-model="form.status"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="active">សកម្ម</option>
              <option value="expired">បានផុតកំណត់</option>
              <option value="terminated">បានបញ្ចប់</option>
            </select>
          </div>
          <div>
            <label class="block text-sm mb-1">កំណត់ចំណាំ</label>
            <textarea v-model="form.notes" rows="2"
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
import { ref, reactive, onMounted, computed } from 'vue'
import axios from '../axios'

const rentals   = ref([])
const allUsers  = ref([])
const allHouses = ref([])
const loading   = ref(false)
const showModal = ref(false)
const editMode  = ref(false)
const submitting = ref(false)
const errorMsg  = ref('')
const editId    = ref(null)

const renters = computed(() => allUsers.value.filter(u => u.role === 'renter'))
const availableHouses = computed(() => allHouses.value.filter(h => h.status === 'available'))

function statusLabel(s) {
  return { active: 'សកម្ម', expired: 'ផុតកំណត់', terminated: 'បានបញ្ចប់' }[s] || s
}

const form = reactive({
  user_id: '', house_id: '', start_date: '', end_date: '',
  rent_price: '', status: 'active', notes: ''
})

function resetForm() {
  form.user_id = ''; form.house_id = ''; form.start_date = ''
  form.end_date = ''; form.rent_price = ''; form.status = 'active'; form.notes = ''
  errorMsg.value = ''; editId.value = null
}

function closeModal() { showModal.value = false; editMode.value = false; resetForm() }

function openEdit(rental) {
  editMode.value = true; showModal.value = true; editId.value = rental.id
  form.start_date = rental.start_date; form.end_date = rental.end_date
  form.rent_price = rental.rent_price; form.status = rental.status; form.notes = rental.notes || ''
}

async function fetchAll() {
  loading.value = true
  try {
    const [r, u, h] = await Promise.all([
      axios.get('/rental'), axios.get('/user'), axios.get('/house')
    ])
    rentals.value = r.data; allUsers.value = u.data; allHouses.value = h.data
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function submitForm() {
  submitting.value = true; errorMsg.value = ''
  try {
    if (editMode.value) await axios.put(`/rental/${editId.value}`, { ...form })
    else await axios.post('/rental', { ...form })
    await fetchAll(); closeModal()
  } catch (e) {
    errorMsg.value = e.response?.data?.message || 'មានបញ្ហា សូមព្យាយាមម្តងទៀត'
  } finally { submitting.value = false }
}

async function deleteRental(id) {
  if (!confirm('តើអ្នកពិតជាចង់លុបកិច្ចសន្យានេះ?')) return
  try { await axios.delete(`/rental/${id}`); await fetchAll() }
  catch (e) { alert('មិនអាចលុបបាន') }
}

onMounted(fetchAll)
</script>