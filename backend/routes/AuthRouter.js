const { signupValidation, loginValidation } = require('../middlewares/AuthValidation');

const router=require('express').Router();
const { signup,login } = require('../controllers/AuthController');

router.post('/signup',signupValidation,signup);
router.post('/login',loginValidation,login);

module.exports = router;
