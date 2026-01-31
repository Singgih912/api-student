const getAll = (req, res) => {
  res.status(200).json({
    message: 'Get all siswa success'
  });
};

const create = (req, res) => {
  res.status(201).json({
    message: 'Create siswa success'
  });
};

const update = (req, res) => {
  res.status(200).json({
    message: 'Update siswa success'
  });
};

const remove = (req, res) => {
  res.status(200).json({
    message: 'Delete siswa success'
  });
};

module.exports = {
  getAll,
  create,
  update,
  remove
};
