// Allows the request only when the :userId in the URL belongs to the
// authenticated user. Must run after the auth middleware.
const ownUser = (req, res, next) => {
  if (!req.user || String(req.user.userId) !== String(req.params.userId)) {
    return res
      .status(403)
      .json({ message: "Access denied: you can only access your own cart" });
  }

  next();
};

module.exports = ownUser;
