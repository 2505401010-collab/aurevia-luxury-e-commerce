import express from 'express';
import { getEngravingSpecs, previewEngraving } from '../controllers/engravingController.js';

const router = express.Router();

router.get('/specs', getEngravingSpecs);
router.post('/preview', previewEngraving);

export default router;
