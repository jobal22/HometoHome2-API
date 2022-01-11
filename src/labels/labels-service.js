const LabelsService = {
  getAllLabels(knex) {
    return knex.select("*").from("labels");
  },
  insertLabel(knex, newLabel) {
    return knex
      .insert(newLabel)
      .into("labels")
      .returning("*")
      .then((rows) => {
        return rows[0];
      });
  },
  getById(knex, id) {
    return knex.from("labels").select("*").where("id", id).first();
  },
  deleteLabel(knex, id) {
    return knex("labels").where({ id }).delete();
  },
  updateLabel(knex, id, newLabelFields) {
    return knex("labels").where({ id }).update(newLabelFields);
  },
};

module.exports = LabelsService;
