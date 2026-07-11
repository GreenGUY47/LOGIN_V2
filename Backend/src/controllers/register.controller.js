import registerModel from "../models/register.model.js";

const createUser = async (req, res) => {
  try {
    const { userName, email, password } = req.body;
    const user = await registerModel.create(req.body);
    res.status(201).json({
        message: `NEW USER CREATED`,
        user: user.userName
    })
  } catch (error) {
    console.log(`SOMETHING WENT WRONG: ${error}`)
  }
};


export { createUser }