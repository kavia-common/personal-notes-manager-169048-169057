'use strict';

const notesRepository = require('../repositories/notesRepository');

/**
 * NotesService encapsulates business logic for handling notes data.
 */
class NotesService {
  async init() {
    // Ensure DB schema exists in a lightweight manner
    await notesRepository.ensureSchema();
  }

  async createNote(payload) {
    return notesRepository.create(payload);
  }

  async getNoteById(id) {
    const note = await notesRepository.findById(id);
    if (!note) {
      const err = new Error('Note not found');
      err.status = 404;
      throw err;
    }
    return note;
  }

  async listNotes({ archived, search, limit, offset }) {
    return notesRepository.list({ archived, search, limit, offset });
  }

  async updateNote(id, payload) {
    const updated = await notesRepository.update(id, payload);
    if (!updated) {
      const err = new Error('Note not found');
      err.status = 404;
      throw err;
    }
    return updated;
  }

  async deleteNote(id) {
    const ok = await notesRepository.delete(id);
    if (!ok) {
      const err = new Error('Note not found');
      err.status = 404;
      throw err;
    }
    return true;
  }
}

module.exports = new NotesService();
