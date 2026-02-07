exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({
      message: "User does not exist"
    });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({
      message: "Incorrect password"
    });
  }

  const token = createToken(user);

  res.json({
    message: "Login successful",
    token,
    name: user.name // 🔥 send it to frontend
  });
};
