'use strict';

const db = require('../db/client');

/**
 * NotesRepository encapsulates direct database operations for notes.
 * This enables easier testing and future migration between DB engines.
 */
class NotesRepository {
  /**
   * Creates the notes table if it does not exist.
   * This is a lightweight migration approach suitable for sample/demo apps.
   */
  async ensureSchema() {
    const sql = `
      CREATE TABLE IF NOT EXISTS notes (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        color VARCHAR(32),
        is_archived BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS idx_notes_is_archived ON notes(is_archived);
      CREATE INDEX IF NOT EXISTS idx_notes_created_at ON notes(created_at);
    `;
    await db.query(sql);
  }

  async create({ title, content, color = null, isArchived = false }) {
    const sql = `
      INSERT INTO notes (title, content, color, is_archived)
      VALUES ($1, $2, $3, $4)
      RETURNING id, title, content, color, is_archived AS "isArchived", created_at AS "createdAt", updated_at AS "updatedAt";
    `;
    const { rows } = await db.query(sql, [title, content, color, isArchived]);
    return rows[0];
  }

  async findById(id) {
    const sql = `
      SELECT id, title, content, color, is_archived AS "isArchived", created_at AS "createdAt", updated_at AS "updatedAt"
      FROM notes
      WHERE id = $1
      LIMIT 1;
    `;
    const { rows } = await db.query(sql, [id]);
    return rows[0] || null;
  }

  async list({ archived, search, limit = 50, offset = 0 }) {
    const conditions = [];
    const params = [];
    let paramIndex = 1;

    if (typeof archived === 'boolean') {
      conditions.push(`is_archived = $${paramIndex++}`);
      params.push(archived);
    }

    if (search) {
      conditions.push(`(title ILIKE $${paramIndex} OR content ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `
      SELECT id, title, content, color, is_archived AS "isArchived", created_at AS "createdAt", updated_at AS "updatedAt"
      FROM notes
      ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${paramIndex++}
      OFFSET $${paramIndex}
    `;

    params.push(limit);
    params.push(offset);

    const { rows } = await db.query(sql, params);
    return rows;
  }

  async update(id, { title, content, color, isArchived }) {
    const updates = [];
    const params = [];
    let idx = 1;

    if (title !== undefined) {
      updates.push(`title = $${idx++}`);
      params.push(title);
    }
    if (content !== undefined) {
      updates.push(`content = $${idx++}`);
      params.push(content);
    }
    if (color !== undefined) {
      updates.push(`color = $${idx++}`);
      params.push(color);
    }
    if (isArchived !== undefined) {
      updates.push(`is_archived = $${idx++}`);
      params.push(isArchived);
    }

    if (!updates.length) {
      // Nothing to update
      const existing = await this.findById(id);
      return existing;
    }

    const sql = `
      UPDATE notes
      SET ${updates.join(', ')}, updated_at = NOW()
      WHERE id = $${idx}
      RETURNING id, title, content, color, is_archived AS "isArchived", created_at AS "createdAt", updated_at AS "updatedAt";
    `;
    params.push(id);

    const { rows } = await db.query(sql, params);
    return rows[0] || null;
  }

  async delete(id) {
    const sql = 'DELETE FROM notes WHERE id = $1;';
    const result = await db.query(sql, [id]);
    return result.rowCount > 0;
  }
}

module.exports = new NotesRepository();
