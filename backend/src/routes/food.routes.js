const express = require('express');
const router = express.Router();
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middleware/auth.middleware');
const multer = require('multer');

const upload = multer({ 
    storage : multer.memoryStorage(),
});

// POST / api/food [protected]

router.post('/',
    authMiddleware.authFoodParterMiddleware,
    upload.single("video"),
    foodController.createFood);

router.get('/',
    authMiddleware.authUserMiddleware,
    foodController.getFoodItems);

router.post('/like',
    authMiddleware.authUserMiddleware,
    foodController.likeFood
);

router.post('/save',
    authMiddleware.authUserMiddleware,
    foodController.foodSave
)

router.get('/saved',
    authMiddleware.authUserMiddleware,
    foodController.getSaveFood
);

module.exports = router;