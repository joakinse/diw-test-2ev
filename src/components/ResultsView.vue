<script setup>
import { computed } from 'vue'
import { Home, RotateCcw } from 'lucide-vue-next'

const props = defineProps({
  results: {
    type: Array,
    required: true,
  },
  mode: {
    type: String,
    required: true,
  },
})

defineEmits(['restart', 'home'])

const total = computed(() => props.results.length)
const correct = computed(() => props.results.filter((item) => item.selected === item.answer).length)
const unanswered = computed(() => props.results.filter((item) => !item.selected).length)
const errors = computed(() => props.results.filter((item) => item.selected && item.selected !== item.answer).length)
const score = computed(() => ((correct.value / total.value) * 10).toFixed(2))

function answerText(item, key) {
  return key ? `${key.toUpperCase()} · ${item.options[key]}` : 'Sin responder'
}

function resultColor(item) {
  if (!item.selected) return 'grey'
  return item.selected === item.answer ? 'success' : 'error'
}

function resultLabel(item) {
  if (!item.selected) return 'Sin responder'
  return item.selected === item.answer ? 'Correcta' : 'Incorrecta'
}
</script>

<template>
  <v-card class="results-card" elevation="5">
    <v-card-text>
      <div class="results-heading">
        <div>
          <p class="eyebrow">{{ mode === 'failed' ? 'Preguntas falladas' : 'Test completo' }}</p>
          <h1>Resultado final</h1>
        </div>
        <v-chip color="primary" size="large">Nota {{ score }}/10</v-chip>
      </div>

      <v-row class="my-2" dense>
        <v-col cols="6" md="3">
          <v-sheet class="stat-box success-stat">
            <strong>{{ correct }}</strong>
            <span>Aciertos</span>
          </v-sheet>
        </v-col>
        <v-col cols="6" md="3">
          <v-sheet class="stat-box error-stat">
            <strong>{{ errors }}</strong>
            <span>Errores</span>
          </v-sheet>
        </v-col>
        <v-col cols="6" md="3">
          <v-sheet class="stat-box neutral-stat">
            <strong>{{ unanswered }}</strong>
            <span>Sin responder</span>
          </v-sheet>
        </v-col>
        <v-col cols="6" md="3">
          <v-sheet class="stat-box score-stat">
            <strong>{{ total }}</strong>
            <span>Preguntas</span>
          </v-sheet>
        </v-col>
      </v-row>

      <div class="results-actions">
        <v-btn color="primary" @click="$emit('restart')">
          <RotateCcw :size="18" aria-hidden="true" />
          Repetir test
        </v-btn>
        <v-btn variant="outlined" color="primary" @click="$emit('home')">
          <Home :size="18" aria-hidden="true" />
          Inicio
        </v-btn>
      </div>

      <v-divider class="my-6" />

      <div class="correction-list">
        <v-card
          v-for="item in results"
          :key="item.id"
          class="correction-item"
          :class="`is-${resultColor(item)}`"
          variant="outlined"
        >
          <v-card-text>
            <div class="correction-title">
              <strong>Pregunta {{ item.id }}</strong>
              <v-chip :color="resultColor(item)" variant="tonal" size="small">
                {{ resultLabel(item) }}
              </v-chip>
            </div>
            <p class="correction-question">{{ item.question }}</p>
            <p><strong>Tu respuesta:</strong> {{ answerText(item, item.selected) }}</p>
            <p><strong>Respuesta correcta:</strong> {{ answerText(item, item.answer) }}</p>
          </v-card-text>
        </v-card>
      </div>
    </v-card-text>
  </v-card>
</template>
