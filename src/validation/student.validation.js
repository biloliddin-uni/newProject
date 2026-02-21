import Joi from 'joi';

const objectId = /^[0-9a-fA-F]{24}$/;

class StudentValidation {
  create() {
    return Joi.object({
      fullName: Joi.string().trim().required(),
      phone: Joi.string().trim().required(),
      age: Joi.number().integer().min(1).required(),
      group: Joi.string().pattern(objectId).required()
    });
  }

  update() {
    return Joi.object({
      fullName: Joi.string().trim().optional(),
      phone: Joi.string().trim().optional(),
      age: Joi.number().integer().min(1).optional(),
      group: Joi.string().pattern(objectId).optional()
    }).min(1);
  }
}

export default new StudentValidation();
