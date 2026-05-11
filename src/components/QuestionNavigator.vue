<script setup>
defineProps({
  questions: {
    type: Array,
    required: true,
  },
  answers: {
    type: Object,
    required: true,
  },
  currentIndex: {
    type: Number,
    required: true,
  },
})

defineEmits(['go-to'])
</script>

<template>
  <v-card class="navigator-card" elevation="2">
    <v-card-title>Resumen</v-card-title>
    <v-card-text>
      <div class="question-grid" aria-label="Resumen de preguntas">
        <button
          v-for="(question, index) in questions"
          :key="question.id"
          class="question-dot"
          :class="{
            active: currentIndex === index,
            answered: answers[question.id],
          }"
          type="button"
          @click="$emit('go-to', index)"
        >
          {{ index + 1 }}
        </button>
      </div>
    </v-card-text>
  </v-card>
</template>
