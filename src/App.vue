<script setup>
import { computed, ref } from 'vue'
import HomeView from './components/HomeView.vue'
import QuestionCard from './components/QuestionCard.vue'
import QuestionNavigator from './components/QuestionNavigator.vue'
import ResultsView from './components/ResultsView.vue'
import { questions } from './data/questions'
import {
  getFailedQuestionIds,
  setFailedQuestionIds,
  updateFailedQuestionsFromResult,
} from './utils/failedQuestionsCookie'

const screen = ref('home')
const mode = ref('full')
const currentIndex = ref(0)
const answers = ref({})
const resultItems = ref([])
const failedIds = ref(getFailedQuestionIds())

const activeQuestions = computed(() => {
  if (mode.value !== 'failed') return questions

  const ids = new Set(failedIds.value)
  return questions.filter((question) => ids.has(question.id))
})

const currentQuestion = computed(() => activeQuestions.value[currentIndex.value])

function startTest(nextMode) {
  mode.value = nextMode
  currentIndex.value = 0
  answers.value = {}
  resultItems.value = []
  screen.value = 'test'
}

function goHome() {
  failedIds.value = getFailedQuestionIds()
  screen.value = 'home'
}

function clearFailedQuestions() {
  setFailedQuestionIds([])
  failedIds.value = []
}

function setAnswer(answer) {
  answers.value = {
    ...answers.value,
    [currentQuestion.value.id]: answer,
  }
}

function goToQuestion(index) {
  currentIndex.value = index
}

function finishTest() {
  const unansweredCount = activeQuestions.value.filter((question) => !answers.value[question.id]).length
  const shouldFinish = unansweredCount === 0
    || window.confirm(`Hay ${unansweredCount} pregunta${unansweredCount === 1 ? '' : 's'} sin responder. ¿Quieres finalizar igualmente?`)

  if (!shouldFinish) return

  resultItems.value = activeQuestions.value.map((question) => ({
    ...question,
    selected: answers.value[question.id] || '',
  }))

  failedIds.value = updateFailedQuestionsFromResult(resultItems.value)
  screen.value = 'results'
}
</script>

<template>
  <v-app>
    <v-main>
      <v-container class="app-container">
        <HomeView
          v-if="screen === 'home'"
          :failed-count="failedIds.length"
          @start-full="startTest('full')"
          @start-failed="startTest('failed')"
          @clear-failed="clearFailedQuestions"
        />

        <template v-else-if="screen === 'test' && currentQuestion">
          <v-row>
            <v-col cols="12" lg="8">
              <QuestionCard
                :question="currentQuestion"
                :current-index="currentIndex"
                :total="activeQuestions.length"
                :selected-answer="answers[currentQuestion.id]"
                @answer="setAnswer"
                @previous="currentIndex--"
                @next="currentIndex++"
                @finish="finishTest"
                @home="goHome"
              />
            </v-col>
            <v-col cols="12" lg="4">
              <QuestionNavigator
                :questions="activeQuestions"
                :answers="answers"
                :current-index="currentIndex"
                @go-to="goToQuestion"
              />
            </v-col>
          </v-row>
        </template>

        <ResultsView
          v-else-if="screen === 'results'"
          :results="resultItems"
          :mode="mode"
          @restart="startTest(mode)"
          @home="goHome"
        />
      </v-container>
    </v-main>
  </v-app>
</template>
