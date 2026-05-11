<script setup>
import { computed } from 'vue'
import { ChevronLeft, ChevronRight, Flag, Home } from 'lucide-vue-next'

const props = defineProps({
  question: {
    type: Object,
    required: true,
  },
  currentIndex: {
    type: Number,
    required: true,
  },
  total: {
    type: Number,
    required: true,
  },
  selectedAnswer: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['answer', 'previous', 'next', 'finish', 'home'])

const optionEntries = computed(() => Object.entries(props.question.options))
</script>

<template>
  <v-card class="question-card" elevation="5">
    <v-card-text class="question-card-body">
      <div class="question-topline">
        <v-chip color="primary" variant="tonal">
          Pregunta {{ currentIndex + 1 }} de {{ total }}
        </v-chip>
        <v-btn variant="text" color="primary" @click="emit('home')">
          <Home :size="18" aria-hidden="true" />
          Inicio
        </v-btn>
      </div>

      <v-progress-linear
        :model-value="((currentIndex + 1) / total) * 100"
        color="primary"
        height="10"
        rounded
        class="my-5"
      />

      <h2 class="question-title">{{ question.question }}</h2>

      <v-radio-group
        :model-value="selectedAnswer"
        class="answer-group"
        @update:model-value="emit('answer', $event)"
      >
        <v-radio
          v-for="[key, text] in optionEntries"
          :key="key"
          class="answer-option"
          :value="key"
        >
          <template #label>
            <span class="option-label">
              <strong>{{ key.toUpperCase() }}</strong>
              <span>{{ text }}</span>
            </span>
          </template>
        </v-radio>
      </v-radio-group>

      <div class="test-actions">
        <v-btn
          variant="outlined"
          color="primary"
          :disabled="currentIndex === 0"
          @click="emit('previous')"
        >
          <ChevronLeft :size="18" aria-hidden="true" />
          Anterior
        </v-btn>

        <v-btn
          variant="outlined"
          color="primary"
          :disabled="currentIndex === total - 1"
          @click="emit('next')"
        >
          Siguiente
          <ChevronRight :size="18" aria-hidden="true" />
        </v-btn>

        <v-btn color="primary" @click="emit('finish')">
          <Flag :size="18" aria-hidden="true" />
          Finalizar
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>
