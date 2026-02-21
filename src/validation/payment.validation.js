import Joi from 'joi';

const objectId = /^[0-9a-fA-F]{24}$/;

class PaymentValidation {
  create() {
    return Joi.object({
      student: Joi.string().pattern(objectId).required(),
      amount: Joi.number().min(0).required(),
      date: Joi.date().optional()
    });
  }

  update() {
    return Joi.object({
      student: Joi.string().pattern(objectId).optional(),
      amount: Joi.number().min(0).optional(),
      date: Joi.date().optional()
    }).min(1);
  }
}

export default new PaymentValidation();
