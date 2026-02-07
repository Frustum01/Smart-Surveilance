exports.signup = async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(409).json({
      message: "Email already registered"
    });
  }

  await User.create({ name, email, password });

  res.status(201).json({
    message: "Signup successful"
  });
};
