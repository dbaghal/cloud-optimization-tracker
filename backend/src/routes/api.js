const express = require('express');
const router = express.Router();
const optimizationController = require('../controllers/optimization');

// Define API routes
router.get('/optimizations', optimizationController.getOptimizations);
router.post('/optimizations', optimizationController.createOptimization);
router.get('/optimizations/:id', optimizationController.getOptimizationById);
router.put('/optimizations/:id', optimizationController.updateOptimization);
router.delete('/optimizations/:id', optimizationController.deleteOptimization);

module.exports = router;