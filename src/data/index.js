import { reactQuestions } from './react'
import { jsQuestions } from './js'
import { browserQuestions } from './browser'
import { fastapiQuestions } from './fastapi'
import { agentQuestions } from './agent'
import { databaseQuestions } from './database'
import { projectQuestions } from './project'
import { behavioralQuestions } from './behavioral'

export const categories = [
  { id: 'react', title: { en: 'React', zh: 'React' } },
  { id: 'js', title: { en: 'JavaScript', zh: 'JavaScript' } },
  { id: 'browser', title: { en: 'Browser & CSS', zh: '浏览器与 CSS' } },
  { id: 'fastapi', title: { en: 'FastAPI & Backend', zh: 'FastAPI 后端' } },
  { id: 'agent', title: { en: 'AI Agent Development', zh: 'AI Agent 开发' } },
  { id: 'database', title: { en: 'Database & Deployment', zh: '数据库与部署' } },
  { id: 'project', title: { en: 'Projects & Scenarios', zh: '项目与场景' } },
  { id: 'behavioral', title: { en: 'Behavioral & HR', zh: '行为与 HR 面试' } },
]

export const questions = [
  ...reactQuestions,
  ...jsQuestions,
  ...browserQuestions,
  ...fastapiQuestions,
  ...agentQuestions,
  ...databaseQuestions,
  ...projectQuestions,
  ...behavioralQuestions,
]
