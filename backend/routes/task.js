const express = require("express")
const router = express.Router()

const Task = require("../models/Task")
const authMiddleware = require("../middleware/authMiddleware")

router.post("/", authMiddleware, async (req, res) => {
  try {

    const { title, description, dueDate, priority } = req.body

    const task = new Task({
      title,
      description,
      dueDate,
      priority,
      user: req.user.id
    })

    await task.save()

    res.json({
      message: "Task Created Successfully",
      task
    })

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

router.get("/", authMiddleware, async (req, res) => {
  try {

    const tasks = await Task.find({
      user: req.user.id
    })

    res.json(tasks)

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

router.put("/:id", authMiddleware, async (req, res) => {
  try {

    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user.id
    })

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      })
    }

    const { title, description, dueDate, priority, status } = req.body

    task.title = title
    task.description = description
    task.dueDate = dueDate
    task.priority = priority
    task.status = status

    await task.save()

    res.json({
      message: "Task Updated Successfully",
      task
    })

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

router.delete("/:id", authMiddleware, async (req, res) => {
  try {

    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    })

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      })
    }

    res.json({
      message: "Task Deleted Successfully"
    })

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

module.exports = router