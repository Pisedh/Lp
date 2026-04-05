<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">គ្រប់គ្រងការទូទាត់</h1>
      <button @click="showModal = true"
        class="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 0 640 640" fill="white">
          <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/>
        </svg>
        បន្ថែមការទូទាត់
      </button>
    </div>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-100 text-gray-600">
          <tr>
            <th class="text-left px-4 py-3">#</th>
            <th class="text-left px-4 py-3">អ្នកជួល</th>
            <th class="text-left px-4 py-3">ផ្ទះ</th>
            <th class="text-left px-4 py-3">ចំនួនទឹកប្រាក់</th>
            <th class="text-left px-4 py-3">ថ្ងៃត្រូវបង់</th>
            <th class="text-left px-4 py-3">ថ្ងៃបង់</th>
            <th class="text-left px-4 py-3">ស្ថានភាព</th>
            <th class="text-left px-4 py-3">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="8" class="text-center py-6 text-gray-400">កំពុងផ្ទុក...</td>
          </tr>
          <tr v-else-if="payments.length === 0">
            <td colspan="8" class="text-center py-6 text-gray-400">មិនមានការទូទាត់</td>
          </tr>
          <tr v-for="(pay, index) in payments" :key="pay.id" class="border-t hover:bg-gray-50">
            <td class="px-4 py-3">{{ index + 1 }}</td>
            <td class="px-4 py-3">{{ pay.rental?.user?.name || '—' }}</td>
            <td class="px-4 py-3">{{ pay.rental?.house?.name || '—' }}</td>
            <td class="px-4 py-3">${{ pay.amount }}</td>
            <td class="px-4 py-3">{{ pay.due_date }}</td>
            <td class="px-4 py-3">{{ pay.paid_date || '—' }}</td>
            <td class="px-4 py-3">
              <span :class="{
                'bg-green-100 text-green-700':  pay.status === 'paid',
                'bg-yellow-100 text-yellow-700': pay.status === 'unpaid',
                'bg-red-100 text-red-700':       pay.status === 'late',
              }" class="px-2 py-1 rounded-full text-xs font-medium">
                {{ statusLabel(pay.status) }}
              </span>
            </td>
            <td class="px-4 py-3">
              <button @click="openEdit(pay)" class="text-blue-600 hover:underline text-xs mr-2">កែ</button>
              <button @click="deletePayment(pay.id)" class="text-red-500 hover:underline text-xs">លុប</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-bold">{{ editMode ? 'កែការទូទាត់' : 'បន្ថែមការទូទាត់' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-black text-xl">&times;</button>
        </div>
        <div class="space-y-3">
          <div v-if="!editMode">
            <label class="block text-sm mb-1">កិច្ចសន្យា (អ្នកជួល - ផ្ទះ)</label>
            <select v-model="form.rental_id"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="">— ជ្រើសកិច្ចសន្យា —</option>
              <option v-for="r in activeRentals" :key="r.id" :value="r.id">
                {{ r.user?.name }} → {{ r.house?.name }} ({{ r.house?.room_number }})
              </option>
            </select>
          </div>
          <div>
            <label class="block text-sm mb-1">ចំនួនទឹកប្រាក់ ($)</label>
            <input v-model="form.amount" type="number"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">ថ្ងៃត្រូវបង់</label>
            <input v-model="form.due_date" type="date"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">ថ្ងៃបង់ (ទុកទំនេរបើមិនទាន់បង់)</label>
            <input v-model="form.paid_date" type="date"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">ស្ថានភាព</label>
            <select v-model="form.status"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="unpaid">មិនទាន់បង់</option>
              <option value="paid">បានបង់</option>
              <option value="late">យឺតយ៉ាវ</option>
            </select>
          </div>
          <div>
            <label class="block text-sm mb-1">កំណត់ចំណាំ</label>
            <textarea v-model="form.note" rows="2"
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

const payments    = ref([])
const allRentals  = ref([])
const loading     = ref(false)
const showModal   = ref(false)
const editMode    = ref(false)
const submitting  = ref(false)
const errorMsg    = ref('')
const editId      = ref(null)

const activeRentals = computed(() => allRentals.value.filter(r => r.status === 'active'))

function statusLabel(s) {
  return { paid: '💚 បានបង់', unpaid: '🟡 មិនទាន់បង់', late: '🔴 យឺតយ៉ាវ' }[s] || s
}

const form = reactive({
  rental_id: '', amount: '', due_date: '',
  paid_date: '', status: 'unpaid', note: ''
})

function resetForm() {
  form.rental_id = ''; form.amount = ''; form.due_date = ''
  form.paid_date = ''; form.status = 'unpaid'; form.note = ''
  errorMsg.value = ''; editId.value = null
}

function closeModal() { showModal.value = false; editMode.value = false; resetForm() }

function openEdit(pay) {
  editMode.value = true; showModal.value = true; editId.value = pay.id
  form.amount = pay.amount; form.due_date = pay.due_date
  form.paid_date = pay.paid_date || ''; form.status = pay.status; form.note = pay.note || ''
}

async function fetchAll() {
  loading.value = true
  try {
    const [p, r] = await Promise.all([axios.get('/payment'), axios.get('/rental')])
    payments.value = p.data; allRentals.value = r.data
  } catch (e) { console.error(e) }
  finally { loading.value = false }
}

async function submitForm() {
  submitting.value = true; errorMsg.value = ''
  try {
    if (editMode.value) await axios.put(`/payment/${editId.value}`, { ...form })
    else await axios.post('/payment', { ...form })
    await fetchAll(); closeModal()
  } catch (e) {
    errorMsg.value = e.response?.data?.message || 'មានបញ្ហា សូមព្យាយាមម្តងទៀត'
  } finally { submitting.value = false }
}

async function deletePayment(id) {
  if (!confirm('តើអ្នកពិតជាចង់លុបការទូទាត់នេះ?')) return
  try { await axios.delete(`/payment/${id}`); await fetchAll() }
  catch (e) { alert('មិនអាចលុបបាន') }
}

onMounted(fetchAll)
</script>