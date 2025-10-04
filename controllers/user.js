import User from "../models/user.js";

const loginOrSignup = async (req, res) => {
  const { phone, address } = req.body;

  try {
    let user = await User.findOne({ phone });
    if (!user) {
      user = new User({ address, phone });
      await user.save();
    } else {
      user.address = address;
      await user.save();
    }
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

export default loginOrSignup;
