import registerModel from '../model/register.model.js'

const registerUser = async (req, res) => {
    const { avater, userName, password, email } = req.body;


    const existedUser = await registerModel.find({
        email
    })

    if(existedUser){
        return res.status(409).json({
            message: `USER ALREADY EXISTS`
        })
    }
    const user = await registerModel.create({
        userName,
        email,
        password,
        avater
    })
    res.status(201).json({
        message: `USER REGISTERED`,
        user
    })
}

export { registerUser };