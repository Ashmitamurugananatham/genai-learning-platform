import { writeFileSync } from 'node:fs'

import { learningModules } from './src/data/learningModules.js'

import { getLessonContent } from './src/data/lessonContent.js'


const lessonRecords = []

// Generate lesson content for every topic
for (const [roleId, modules] of Object.entries(learningModules)) {

    for (const module of modules) {

        for (let topicIndex = 0; topicIndex < module.topics.length; topicIndex++) {

            const lesson = getLessonContent(
                roleId,
                module.id,
                topicIndex
            )

            if (!lesson) {
                throw new Error(
                    `Lesson missing: ${roleId}, module ${module.id}, topic ${topicIndex}`
                )
            }

            lessonRecords.push({
                roleId,
                sourceModuleId: module.id,
                topicIndex,
                topicTitle: module.topics[topicIndex],
                moduleTitle: module.title,
                level: module.level,
                introduction: lesson.introduction,
                explanation: lesson.explanation,
                keyPoints: lesson.keyPoints,
                example: lesson.example,
                codeExample: lesson.codeExample,
                interview: lesson.interview,
                exercise: lesson.exercise
            })
        }
    }
}

// Export JSON file
writeFileSync(
    '../backend/lesson_content.json',
    JSON.stringify(lessonRecords, null, 2),
    'utf-8'
)

console.log('Lesson content exported successfully!')
console.log('Total lesson records:', lessonRecords.length)
console.log('Output: backend/lesson_content.json')