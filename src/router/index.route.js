// Asosiy dispecher

import { Router } from 'express';

import categoryRouter from './category.route.js';
import productRouter from './product.route.js';
import studentRouter from './student.route.js';
import teacherRouter from './teacher.route.js';
import courseRouter from './course.route.js';
import groupRouter from './group.route.js';
import paymentRouter from './payment.route.js';

const router = Router();

router
  .use('/category', categoryRouter)
  .use('/product', productRouter)
  .use('/students', studentRouter)
  .use('/teachers', teacherRouter)
  .use('/courses', courseRouter)
  .use('/groups', groupRouter)
  .use('/payments', paymentRouter);

export default router;
