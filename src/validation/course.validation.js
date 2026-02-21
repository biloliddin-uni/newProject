import Joi from 'joi';

class CourseValidation {
  create() {
    return Joi.object({
      title: Joi.string().trim().required(),
      price: Joi.number().min(0).required(),
      duration: Joi.number().integer().min(1).required()
    });
  }

  update() {
    return Joi.object({
      title: Joi.string().trim().optional(),
      price: Joi.number().min(0).optional(),
      duration: Joi.number().integer().min(1).optional()
    }).min(1);
  }
}

export default new CourseValidation();
