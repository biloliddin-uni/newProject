import Joi from 'joi';

const objectId = /^[0-9a-fA-F]{24}$/;

class GroupValidation {
  create() {
    return Joi.object({
      name: Joi.string().trim().required(),
      course: Joi.string().pattern(objectId).required(),
      teacher: Joi.string().pattern(objectId).required(),
      startDate: Joi.date().required(),
      isActive: Joi.boolean().optional()
    });
  }

  update() {
    return Joi.object({
      name: Joi.string().trim().optional(),
      course: Joi.string().pattern(objectId).optional(),
      teacher: Joi.string().pattern(objectId).optional(),
      startDate: Joi.date().optional(),
      isActive: Joi.boolean().optional()
    }).min(1);
  }
}

export default new GroupValidation();
