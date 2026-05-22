import express from 'express'
import { getLeads, createLead, updateLead, deleteLead } from '../controllers/leadController.js'
import { protect, admin } from '../middleware/auth.js'

const router = express.Router()

router.route('/').get(protect, admin, getLeads).post(createLead)
router.route('/:id').put(protect, admin, updateLead).delete(protect, admin, deleteLead)

export default router
