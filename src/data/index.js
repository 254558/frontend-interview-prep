import { reactQuestions } from './react'
import { jsQuestions } from './js'
import { browserQuestions } from './browser'
import { fastapiQuestions } from './fastapi'
import { agentQuestions } from './agent'
import { databaseQuestions } from './database'
import { testingQuestions } from './testing'
import { projectQuestions } from './project'
import { behavioralQuestions } from './behavioral'

export const categories = [
  { id: 'react', title: { en: 'React', zh: 'React' } },
  { id: 'js', title: { en: 'JavaScript', zh: 'JavaScript' } },
  { id: 'browser', title: { en: 'Browser & CSS', zh: '浏览器与 CSS' } },
  { id: 'fastapi', title: { en: 'FastAPI & Backend', zh: 'FastAPI 后端' } },
  { id: 'agent', title: { en: 'AI Agent Development', zh: 'AI Agent 开发' } },
  { id: 'database', title: { en: 'Database & Deployment', zh: '数据库与部署' } },
  { id: 'testing', title: { en: 'Testing & QA', zh: '测试与质量' } },
  { id: 'project', title: { en: 'Projects & Scenarios', zh: '项目与场景' } },
  { id: 'behavioral', title: { en: 'Behavioral & HR', zh: '行为与 HR 面试' } },
]

export const tracks = [
  { id: 'all', color: '#cccccc', title: { en: 'All', zh: '全部' } },
  { id: 'frontend', color: '#4daafc', title: { en: 'Frontend', zh: '前端' } },
  { id: 'backend', color: '#73c991', title: { en: 'Backend', zh: '后端' } },
  { id: 'agent', color: '#c586c0', title: { en: 'Agent', zh: 'Agent 开发' } },
  { id: 'devops', color: '#e5a15c', title: { en: 'DevOps', zh: '运维' } },
  { id: 'testing', color: '#dcdcaa', title: { en: 'Testing', zh: '测试' } },
  { id: 'hr', color: '#f48771', title: { en: 'HR', zh: '人事' } },
]

const categoryTrack = {
  react: 'frontend',
  js: 'frontend',
  browser: 'frontend',
  project: 'frontend',
  fastapi: 'backend',
  agent: 'agent',
  database: 'devops',
  testing: 'testing',
  behavioral: 'hr',
}

const questionTrackOverrides = {
  'project-04': 'devops',
}

const rawQuestions = [
  ...reactQuestions,
  ...jsQuestions,
  ...browserQuestions,
  ...fastapiQuestions,
  ...agentQuestions,
  ...databaseQuestions,
  ...testingQuestions,
  ...projectQuestions,
  ...behavioralQuestions,
]

export const questions = rawQuestions.map((question) => ({
  ...question,
  track:
    questionTrackOverrides[question.id] ?? categoryTrack[question.category],
}))
