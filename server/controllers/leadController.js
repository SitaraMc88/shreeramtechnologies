import asyncHandler from 'express-async-handler'
import Lead from '../models/Lead.js'

export const getLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find({}).sort({ createdAt: -1 })
  res.json(leads)
})

export const createLead = asyncHandler(async (req, res) => {
  const lead = new Lead(req.body)
  const createdLead = await lead.save()
  res.status(201).json(createdLead)
})

export const updateLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id)
  if (lead) {
    Object.assign(lead, req.body)
    const updatedLead = await lead.save()
    res.json(updatedLead)
  } else {
    res.status(404)
    throw new Error('Lead not found')
  }
})

export const deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id)
  if (lead) {
    await lead.deleteOne()
    res.json({ message: 'Lead removed' })
  } else {
    res.status(404)
    throw new Error('Lead not found')
  }
})
