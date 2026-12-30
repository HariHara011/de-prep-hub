import type { PrepDataset } from '../types/prep';
import {
  planSections,
  prepMeta,
  prepWeeks,
  provenanceLegend,
  timeBudget,
} from './planData';
import { coreQuestions, priorityRankings, questionSections } from './questionBankData';
import {
  genAICourses,
  genAIQuestions,
  genAISections,
  genAISubTopics,
} from './genAIData';
import { allResources } from './resourcesData';

export const prepDataset: PrepDataset = {
  meta: {
    ...prepMeta,
    sourceCount: 123,
    genAIQuestionCount: genAIQuestions.length,
  },
  provenanceLegend,
  planSections,
  timeBudget,
  weeks: prepWeeks,
  priorityRankings,
  questions: coreQuestions,
  questionSections,
  genAI: {
    subTopics: genAISubTopics,
    courses: genAICourses,
    sections: genAISections,
    questions: genAIQuestions,
  },
  resources: allResources,
};
