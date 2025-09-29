'use strict';

const { Pool } = require('pg');

/**
 * Database client using pg Pool.
 * Reads configuration from environment variables. This module
 * exposes a pool instance and helper functions for queries and health checks.
 */
const {
  NOTES_DB_HOST,
  NOTES_DB_PORT,
  NOTES_DB_USER,
  NOTES_DB_PASSWORD,
  NOTES_DB_NAME,
  NOTES_DB_MIN_POOL,
  NOTES_DB_MAX_POOL,
  NOTES_DB_IDLE_TIMEOUT_MS,
  NODE_ENV,
} = process.env;

const pool = new Pool({
  host: NOTES_DB_HOST,
  port: NOTES_DB_PORT ? parseInt(NOTES_DB_PORT, 10) : undefined,
  user: NOTES_DB_USER,
  password: NOTES_DB_PASSWORD,
  database: NOTES_DB_NAME,
  min: NOTES_DB_MIN_POOL ? parseInt(NOTES_DB_MIN_POOL, 10) : 0,
  max: NOTES_DB_MAX_POOL ? parseInt(NOTES_DB_MAX_POOL, 10) : 10,
  idleTimeoutMillis: NOTES_DB_IDLE_TIMEOUT_MS ? parseInt(NOTES_DB_IDLE_TIMEOUT_MS, 10) : 10000,
  allowExitOnIdle: NODE_ENV === 'test',
});

pool.on('error', (err) => {
  // Log and keep process alive. Consumers can decide whether to exit.
  console.error('[DB] Unexpected error on idle client', err);
});

/**
 * Executes a parameterized query.
 * @param {string} text SQL text
 * @param {Array} params parameters
 * @returns {Promise<import('pg').QueryResult>}
 */
async function query(text, params = []) {
  return pool.query(text, params);
}

/**
 * Checks connectivity to the database.
 * @returns {Promise<boolean>}
 */
async function isHealthy() {
  try {
    await pool.query('SELECT 1;');
    return true;
  } catch (e) {
    return false;
  }
}

module.exports = {
  pool,
  query,
  isHealthy,
};
