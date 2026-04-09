import Joi from "joi";

export const registerSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(2).max(120).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(12).pattern(/[A-Z]/).pattern(/[a-z]/).pattern(/[0-9]/).required()
  }).required(),
  params: Joi.object({}).required(),
  query: Joi.object({}).required()
});

export const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }).required(),
  params: Joi.object({}).required(),
  query: Joi.object({}).required()
});
