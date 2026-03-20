const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI)

const surveySchema = new mongoose.Schema({
    ageGroup: String,
    faculty: String,
    satisfaction: String,
    country: String,
    comment: String
})

const Survey = mongoose.model('Survey', surveySchema)

app.get('/api/surveys/count', async (req, res) => {
    try {
        const count = await Survey.countDocuments()
        res.json({ count })
    } catch (err) {
        res.status(500).json({ error: 'Failed to count surveys' })
    }
})

app.get('/api/surveys', async (req, res) => {
    const { page = 1, limit = 10 } = req.query
    try {
        const surveys = await Survey.find()
            .skip((page - 1) * limit)
            .limit(parseInt(limit))
        res.json(surveys)
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch surveys' })
    }
})

app.post('/api/surveys', async (req, res) => {
    const { ageGroup, faculty, satisfaction, country, comment } = req.body
    const survey = new Survey({ ageGroup, faculty, satisfaction, country, comment })
    try {
        await survey.save()
        res.status(201).json({ message: 'Survey submitted successfully' })
    } catch (err) {
        res.status(500).json({ error: 'Failed to submit survey' })
    }
})

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})