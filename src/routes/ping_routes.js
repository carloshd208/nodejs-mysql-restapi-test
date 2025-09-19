import {Router} from 'express';
import {getPing} from '../controllers/ping.controllers.js'

const router=Router()

router.get
(
    '/pruebasql', getPing
);

export default router