const mogoose = require("mongoose");
const bcrypt = require("bcrypt");

const Schema = mogoose.Schema;

const UserSchema = new Schema(
    {
        name: {
            type: String,
            require: true,
        },
        email: {
            type: String,
            require: true,
            unique: true,
        },
        password: {
            type: String,
            require: true,
        },
    },
    { timestamps: true }
);

UserSchema.statics.register = async function (name, email, password) {
    let userInfo = await this.findOne({ email });
    if (userInfo) {
        //throw new Error("Email already exists")
        return { error: "Email already exists" };
    }

    let salt = await bcrypt.genSalt();
    let hashVal = await bcrypt.hash(password, salt);

    let user = await this.create({
        name,
        email,
        password: hashVal,
    });
    return user;
};

UserSchema.statics.login = async function ( email, password) {
    let userInfo = await this.findOne({email}) //db record
    if(!userInfo){
        throw new Error("Email doesn't match in your record")
    }

    let passStatus = await bcrypt.compare(password,userInfo.password) //return bool

    if(passStatus){
        return userInfo
    }else{
        throw new Error('Password Incorrect.')
    }
    
};



module.exports = mogoose.model("User", UserSchema);
