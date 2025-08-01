module.exports = (req, res, next) => {
  // Sample middleware
  console.log("Middleware working");
  next();
};
