import Joi from "joi";

export const expenseCreateSchema = Joi.object({
  body: Joi.object({
    amount: Joi.number().positive().precision(2).required(),
    category: Joi.string().min(2).max(80).required(),
    timestamp: Joi.date().iso().required(),
    description: Joi.string().min(4).max(500).required()
  }).required(),
  params: Joi.object({}).required(),
  query: Joi.object({}).required()
});

export const expenseUpdateSchema = Joi.object({
  body: Joi.object({
    amount: Joi.number().positive().precision(2).optional(),
    category: Joi.string().min(2).max(80).optional(),
    timestamp: Joi.date().iso().optional(),
    description: Joi.string().min(4).max(500).optional()
  }).min(1).required(),
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }).required(),
  query: Joi.object({}).required()
});

export const expenseIdSchema = Joi.object({
  body: Joi.object({}).optional(),
  params: Joi.object({
    id: Joi.string().hex().length(24).required()
  }).required(),
  query: Joi.object({}).required()
});
