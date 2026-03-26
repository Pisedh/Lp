<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">គ្រប់គ្រងអ្នកជួល</h1>
      <button @click="showModal = true"
        class="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" height="20px" width="20px" viewBox="0 0 640 640" fill="white">
          <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/>
        </svg>
        បន្ថែមអ្នកជួល
      </button>
    </div>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-100 text-gray-600">
          <tr>
            <th class="text-left px-4 py-3">#</th>
            <th class="text-left px-4 py-3">ឈ្មោះ</th>
            <th class="text-left px-4 py-3">អុីមែល</th>
            <th class="text-left px-4 py-3">តួនាទី</th>
            <th class="text-left px-4 py-3">លេខបន្ទប់</th>
            <th class="text-left px-4 py-3">ប្រភេទ</th>
            <th class="text-left px-4 py-3">សិទ្ធិ</th>
            <th class="text-left px-4 py-3">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td colspan="8" class="text-center py-6 text-gray-400">កំពុងផ្ទុក...</td>
          </tr>
          <tr v-else-if="users.length === 0">
            <td colspan="8" class="text-center py-6 text-gray-400">មិនមានអ្នកជួល</td>
          </tr>
          <tr v-for="(user, index) in users" :key="user.id" class="border-t hover:bg-gray-50">
            <td class="px-4 py-3">{{ index + 1 }}</td>
            <td class="px-4 py-3">{{ user.name }}</td>
            <td class="px-4 py-3">{{ user.email }}</td>
            <td class="px-4 py-3">
              <span :class="user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'"
                class="px-2 py-1 rounded-full text-xs font-medium">
                {{ user.role === 'admin' ? 'អ្នកគ្រប់គ្រង' : 'អ្នកជួល' }}
              </span>
            </td>
            <td class="px-4 py-3">{{ user.room_number || '—' }}</td>
            <td class="px-4 py-3">{{ user.type || '—' }}</td>
            <td class="px-4 py-3">
              <div class="flex flex-wrap gap-1">
                <span v-for="tool in (user.tools || [])" :key="tool"
                  class="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                  {{ tool }}
                </span>
                <span v-if="!user.tools || user.tools.length === 0" class="text-gray-400 text-xs">គ្មាន</span>
              </div>
            </td>
            <td class="px-4 py-3">
              <button @click="openEdit(user)" class="text-blue-600 hover:underline text-xs mr-2">កែ</button>
              <button @click="deleteUser(user.id)" class="text-red-500 hover:underline text-xs">លុប</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Add / Edit Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div class="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-lg font-bold">{{ editMode ? 'កែអ្នកជួល' : 'បន្ថែមអ្នកជួល' }}</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-black text-xl">&times;</button>
        </div>

        <div class="space-y-3">
          <div>
            <label class="block text-sm mb-1">ឈ្មោះ</label>
            <input v-model="form.name" type="text"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">អុីមែល</label>
            <input v-model="form.email" type="email"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <!-- Password only on create -->
          <div v-if="!editMode">
            <label class="block text-sm mb-1">លេខសំងាត់</label>
            <input v-model="form.password" type="password"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">តួនាទី</label>
            <select v-model="form.role"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="renter">អ្នកជួល</option>
              <option value="admin">អ្នកគ្រប់គ្រង</option>
            </select>
          </div>
          <div>
            <label class="block text-sm mb-1">លេខបន្ទប់</label>
            <input v-model="form.room_number" type="text"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"/>
          </div>
          <div>
            <label class="block text-sm mb-1">ប្រភេទ</label>
            <select v-model="form.type"
              class="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black">
              <option value="">— មិនជ្រើស —</option>
              <option value="booking">Booking</option>
              <option value="pay_now">Pay Now</option>
            </select>
          </div>

          <!-- Tools permission checkboxes -->
          <div>
            <label class="block text-sm mb-2 font-medium">សិទ្ធិប្រើប្រាស់ (Tools)</label>
            <div class="flex flex-wrap gap-2">
              <label v-for="tool in allTools" :key="tool.key"
                class="flex items-center gap-1 text-sm border rounded-lg px-3 py-1 cursor-pointer"
                :class="form.tools.includes(tool.key) ? 'bg-black text-white border-black' : 'bg-white text-gray-700'">
                <input type="checkbox" class="hidden" :value="tool.key" v-model="form.tools"/>
                {{ tool.label }}
              </label>
            </div>
          </div>
        </div>

        <p v-if="errorMsg" class="text-red-500 text-sm mt-3">{{ errorMsg }}</p>

        <div class="flex gap-3 mt-5">
          <button @click="closeModal"
            class="flex-1 border border-gray-300 rounded-lg py-2 text-sm hover:bg-gray-100">
            បោះបង់
          </button>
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

const users     = ref([])
const loading   = ref(false)
const showModal = ref(false)
const editMode  = ref(false)
const submitting = ref(false)
const errorMsg  = ref('')
const editId    = ref(null)

const allTools = [
  { key: 'dashboard', label: 'ផ្ទាំងគ្រប់គ្រង' },
  { key: 'payments',  label: 'ការទូទាត់' },
  { key: 'contracts', label: 'កិច្ចសន្យា' },
  { key: 'reports',   label: 'របាយការណ៍' },
]

const form = reactive({
  name: '', email: '', password: '',
  role: 'renter', room_number: '', type: '', tools: [],
})

function resetForm() {
  form.name = ''; form.email = ''; form.password = ''
  form.role = 'renter'; form.room_number = ''; form.type = ''; form.tools = []
  errorMsg.value = ''
  editId.value = null
}

function closeModal() {
  showModal.value = false
  editMode.value  = false
  resetForm()
}

function openEdit(user) {
  editMode.value   = true
  showModal.value  = true
  editId.value     = user.id
  form.name        = user.name
  form.email       = user.email
  form.role        = user.role
  form.room_number = user.room_number || ''
  form.type        = user.type || ''
  // FIX: tools is already an array from Laravel — no JSON.parse needed
  form.tools       = Array.isArray(user.tools) ? [...user.tools] : []
}

async function fetchUsers() {
  loading.value = true
  try {
    const res   = await axios.get('/user')
    users.value = res.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

async function submitForm() {
  submitting.value = true
  errorMsg.value   = ''
  try {
    if (editMode.value) {
      // FIX: use PUT for full update instead of only patching tools
      await axios.put(`/user/${editId.value}`, {
        name:        form.name,
        email:       form.email,
        role:        form.role,
        room_number: form.room_number,
        type:        form.type,
        tools:       form.tools,
      })
    } else {
      await axios.post('/user', { ...form })
    }
    await fetchUsers()
    closeModal()
  } catch (e) {
    errorMsg.value = e.response?.data?.message || 'មានបញ្ហា សូមព្យាយាមម្តងទៀត'
  } finally {
    submitting.value = false
  }
}

async function deleteUser(id) {
  if (!confirm('តើអ្នកពិតជាចង់លុបអ្នកប្រើនេះ?')) return
  try {
    await axios.delete(`/user/${id}`)
    await fetchUsers()
  } catch (e) {
    alert('មិនអាចលុបបាន')
  }
}

onMounted(fetchUsers)
</script>