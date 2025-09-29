'use strict';

const Joi = require('joi');

const pagination = {
  limit: Joi.number().integer().min(1).max(100).default(50),
  offset: Joi.number().integer().min(0).default(0),
};

const idParamSchema = Joi.object({
  id: Joi.number().integer().min(1).required(),
});

const listQuerySchema = Joi.object({
  archived: Joi.boolean().optional(),
  search: Joi.string().max(255).optional(),
  ...pagination,
});

const createNoteSchema = Joi.object({
  title: Joi.string().trim().min(1).max(255).required(),
  content: Joi.string().trim().min(1).required(),
  color: Joi.string().trim().max(32).allow(null, '').optional(),
  isArchived: Joi.boolean().optional(),
});

const updateNoteSchema = Joi.object({
  title: Joi.string().trim().min(1).max(255).optional(),
  content: Joi.string().trim().min(1).optional(),
  color: Joi.string().trim().max(32).allow(null, '').optional(),
  isArchived: Joi.boolean().optional(),
}).min(1);

module.exports = {
  idParamSchema,
  listQuerySchema,
  createNoteSchema,
  updateNoteSchema,
};
