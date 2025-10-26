import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function initializeDatabase() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS recommendations (
        id SERIAL PRIMARY KEY,
        form_input JSONB NOT NULL,
        ai_output JSONB NOT NULL,
        carbon_score NUMERIC NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log('Database table initialized');
  } catch (error) {
    console.error('Database initialization error:', error);
  }
}

export async function insertRecommendation(data: {
  form_input: any;
  ai_output: any;
  carbon_score: number;
}) {
  // Ensure table exists before inserting
  await initializeDatabase();
  
  return await sql`
    INSERT INTO recommendations (form_input, ai_output, carbon_score)
    VALUES (${JSON.stringify(data.form_input)}, ${JSON.stringify(data.ai_output)}, ${data.carbon_score})
    RETURNING *
  `;
}

export async function getAllRecommendations() {
  return await sql`
    SELECT * FROM recommendations
    ORDER BY created_at DESC
  `;
}

export async function getRecommendationById(id: number) {
  const result = await sql`
    SELECT * FROM recommendations WHERE id = ${id}
  `;
  return result[0];
}

export { sql };

