'use strict';

const express = require('express');
const notesController = require('../controllers/notes');
const { validate } = require('../middleware/validate');
const {
  idParamSchema,
  listQuerySchema,
  createNoteSchema,
  updateNoteSchema,
} = require('../validation/notesSchemas');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Notes
 *     description: Manage personal notes
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Note:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: "Grocery list"
 *         content:
 *           type: string
 *           example: "Milk, Eggs, Bread"
 *         color:
 *           type: string
 *           example: "#2563EB"
 *         isArchived:
 *           type: boolean
 *           example: false
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     NoteCreateInput:
 *       type: object
 *       required: [title, content]
 *       properties:
 *         title:
 *           type: string
 *         content:
 *           type: string
 *         color:
 *           type: string
 *         isArchived:
 *           type: boolean
 *     NoteUpdateInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         content:
 *           type: string
 *         color:
 *           type: string
 *         isArchived:
 *           type: boolean
 */

/**
 * @swagger
 * /api/notes:
 *   get:
 *     summary: List notes
 *     description: Retrieve a paginated list of notes with optional text search and archived filter.
 *     tags: [Notes]
 *     parameters:
 *       - in: query
 *         name: archived
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           default: 0
 *     responses:
 *       200:
 *         description: A list of notes.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Note'
 *                 limit:
 *                   type: integer
 *                 offset:
 *                   type: integer
 *                 count:
 *                   type: integer
 */
router.get('/', validate({ query: listQuerySchema }), notesController.list.bind(notesController));

/**
 * @swagger
 * /api/notes:
 *   post:
 *     summary: Create a new note
 *     description: Create and return a newly created note.
 *     tags: [Notes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NoteCreateInput'
 *     responses:
 *       201:
 *         description: Note created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       400:
 *         description: Validation error
 */
router.post('/', validate({ body: createNoteSchema }), notesController.create.bind(notesController));

/**
 * @swagger
 * /api/notes/{id}:
 *   get:
 *     summary: Get a note by ID
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: The requested note
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found
 */
router.get('/:id', validate({ params: idParamSchema }), notesController.getById.bind(notesController));

/**
 * @swagger
 * /api/notes/{id}:
 *   patch:
 *     summary: Update a note
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/NoteUpdateInput'
 *     responses:
 *       200:
 *         description: Updated note
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found
 *       400:
 *         description: Validation error
 */
router.patch('/:id', validate({ params: idParamSchema, body: updateNoteSchema }), notesController.update.bind(notesController));

/**
 * @swagger
 * /api/notes/{id}:
 *   delete:
 *     summary: Delete a note
 *     tags: [Notes]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       204:
 *         description: Note deleted
 *       404:
 *         description: Note not found
 */
router.delete('/:id', validate({ params: idParamSchema }), notesController.remove.bind(notesController));

module.exports = router;
