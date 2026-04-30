const express = require('express');
const router  = express.Router();
const pool    = require('../config/db');

// GET /tasks → ambil semua task
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY created_at DESC');
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ pesan: 'Terjadi kesalahan server', error: err.message });
  }
});

// GET /tasks/:id → ambil satu task berdasarkan ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ pesan: `Task dengan ID ${id} tidak ditemukan` });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ pesan: 'Terjadi kesalahan server', error: err.message });
  }
});

// POST /tasks → tambah task baru
router.post('/', async (req, res) => {
  try {
    console.log('POST body:', req.body);
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ pesan: 'Field title tidak boleh kosong atau hanya berisi spasi' });
    }

    const result = await pool.query(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
      [title.trim(), description]
    );

    res.status(201).json({ pesan: 'Task berhasil ditambahkan', task: result.rows[0] });
  } catch (err) {
    res.status(500).json({ pesan: 'Terjadi kesalahan server', error: err.message });
  }
});

// PUT /tasks/:id → update task berdasarkan ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    console.log('PUT body:', req.body);

    const { title, description, is_completed } = req.body;

    const cek = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (cek.rows.length === 0) {
      return res.status(404).json({ pesan: `Task dengan ID ${id} tidak ditemukan` });
    }

    const taskLama  = cek.rows[0];
    const titleBaru = title        !== undefined ? title.trim()  : taskLama.title;
    const descBaru  = description  !== undefined ? description   : taskLama.description;

    // Handle is_completed: bisa boolean true/false atau string "true"/"false"
    let selesai = taskLama.is_completed;
    if (is_completed !== undefined) {
      if (is_completed === true || is_completed === 'true') {
        selesai = true;
      } else if (is_completed === false || is_completed === 'false') {
        selesai = false;
      }
    }

    console.log('is_completed yang akan disimpan:', selesai);

    const result = await pool.query(
      'UPDATE tasks SET title=$1, description=$2, is_completed=$3 WHERE id=$4 RETURNING *',
      [titleBaru, descBaru, selesai, id]
    );

    res.status(200).json({ pesan: 'Task berhasil diupdate', task: result.rows[0] });
  } catch (err) {
    res.status(500).json({ pesan: 'Terjadi kesalahan server', error: err.message });
  }
});

// DELETE /tasks/:id → hapus task berdasarkan ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ pesan: `Task dengan ID ${id} tidak ditemukan` });
    }

    res.status(200).json({ pesan: 'Task berhasil dihapus', task: result.rows[0] });
  } catch (err) {
    res.status(500).json({ pesan: 'Terjadi kesalahan server', error: err.message });
  }
});

module.exports = router;