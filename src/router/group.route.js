import { Router } from 'express';

import controller from '../controller/group.controller.js';
import { validate } from '../middleware/validate.js';
import group from '../validation/group.validation.js';

const router = Router();

router
  .post('/', validate(group.create), controller.create)
  .get('/', controller.findAll)
  .get('/:id', controller.findById)
  .put('/:id', validate(group.update), controller.update)
  .delete('/:id', controller.delete);

export default router;
