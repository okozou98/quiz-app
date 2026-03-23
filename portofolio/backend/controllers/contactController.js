const pool = require("../config/db");

// Soumettre un message de projet
exports.submitContact = async (req, res) => {
  const { name, email, type, message } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ message: "Tous les champs obligatoires doivent être remplis." });
  }

  try {
    const query =
      "INSERT INTO contacts (name, email, project_type, message) VALUES ($1, $2, $3, $4) RETURNING *";
    const values = [name, email, type, message];

    const result = await pool.query(query, values);
    res
      .status(201)
      .json({ message: "Message reçu avec succès !", data: result.rows[0] });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Erreur lors de l'enregistrement du message." });
  }
};
s;
