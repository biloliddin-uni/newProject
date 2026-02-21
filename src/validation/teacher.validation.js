import Joi from 'joi';

class TeacherValidation {
  create() {
    return Joi.object({
      fullName: Joi.string().trim().required(),
      phone: Joi.string().trim().required(),
      specialty: Joi.string().trim().required()
    });
  }

  update() {
    return Joi.object({
      fullName: Joi.string().trim().optional(),
      phone: Joi.string().trim().optional(),
      specialty: Joi.string().trim().optional()
    }).min(1);
  }
}

export default new TeacherValidation();
