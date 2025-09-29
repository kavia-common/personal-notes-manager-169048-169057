'use strict';

const notesService = require('../services/notes');

/**
 * NotesController handles HTTP requests and responses for notes operations.
 */
class NotesController {
  // PUBLIC_INTERFACE
  async create(req, res, next) {
    /** Creates a new note. */
    try {
      const note = await notesService.createNote(req.body);
      return res.status(201).json(note);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  async getById(req, res, next) {
    /** Fetch a note by ID. */
    try {
      const { id } = req.params;
      const note = await notesService.getNoteById(id);
      return res.status(200).json(note);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  async list(req, res, next) {
    /** List notes with filters and pagination. */
    try {
      const { archived, search, limit, offset } = req.query;
      const notes = await notesService.listNotes({ archived, search, limit, offset });
      return res.status(200).json({
        items: notes,
        limit: Number(limit),
        offset: Number(offset),
        count: notes.length,
      });
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  async update(req, res, next) {
    /** Update fields of a note by ID. */
    try {
      const { id } = req.params;
      const updated = await notesService.updateNote(id, req.body);
      return res.status(200).json(updated);
    } catch (err) {
      return next(err);
    }
  }

  // PUBLIC_INTERFACE
  async remove(req, res, next) {
    /** Delete a note by ID. */
    try {
      const { id } = req.params;
      await notesService.deleteNote(id);
      return res.status(204).send();
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = new NotesController();
