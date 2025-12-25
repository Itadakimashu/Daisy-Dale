import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "daisy_dale_db",
  port: 5736,
});

const executeQuery = async (sql, params = []) => {
  const [results] = await pool.execute(sql, params);
  return results;
};

const getOne = async (sql, params = []) => {
  const results = await executeQuery(sql, params);
  return results[0] || null;
};

const getAll = async (sql, params = []) => {
  return await executeQuery(sql, params);
};

const insert = async (sql, params = []) => {
  const result = await executeQuery(sql, params);
  return result.insertId;
};

const update = async (sql, params = []) => {
  const result = await executeQuery(sql, params);
  return result.affectedRows;
};

const remove = async (sql, params = []) => {
  const result = await executeQuery(sql, params);
  return result.affectedRows;
};

export { getOne, getAll, insert, update, remove };
