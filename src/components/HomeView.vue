<script setup>
import { AlertCircle, ListChecks, RotateCcw } from 'lucide-vue-next'

defineProps({
  failedCount: {
    type: Number,
    required: true,
  },
})

defineEmits(['start-full', 'start-failed', 'clear-failed'])
</script>

<template>
  <section class="home-shell">
    <v-card class="home-card" elevation="8">
      <v-card-text>
        <p class="eyebrow">Diseño de Interfaces Web · 2º DAW</p>
        <h1>Test 2ª Evaluación - Diseño de Interfaces Web</h1>
        <p class="intro">
          Practica las 50 preguntas del examen, revisa la corrección completa y repite
          automáticamente las preguntas que hayas fallado.
        </p>

        <div class="home-actions">
          <v-btn
            color="primary"
            size="large"
            class="action-btn"
            @click="$emit('start-full')"
          >
            <ListChecks :size="20" aria-hidden="true" />
            Comenzar test
          </v-btn>

          <v-btn
            color="secondary"
            size="large"
            variant="flat"
            class="action-btn"
            :disabled="failedCount === 0"
            @click="$emit('start-failed')"
          >
            <AlertCircle :size="20" aria-hidden="true" />
            Test de preguntas falladas
          </v-btn>
        </div>

        <v-alert
          class="mt-6"
          :type="failedCount ? 'warning' : 'info'"
          variant="tonal"
          density="comfortable"
        >
          <span v-if="failedCount">
            Hay {{ failedCount }} pregunta{{ failedCount === 1 ? '' : 's' }} fallada{{ failedCount === 1 ? '' : 's' }}
            guardada{{ failedCount === 1 ? '' : 's' }} en cookies persistentes.
          </span>
          <span v-else>
            Aún no hay preguntas falladas guardadas.
          </span>
        </v-alert>

        <v-btn
          v-if="failedCount"
          variant="text"
          color="error"
          class="mt-3"
          @click="$emit('clear-failed')"
        >
          <RotateCcw :size="18" aria-hidden="true" />
          Borrar preguntas falladas
        </v-btn>
      </v-card-text>
    </v-card>
  </section>
</template>
