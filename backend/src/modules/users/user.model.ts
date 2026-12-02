//schema defines the structure of the collection or table
//model is wwhat  you use to interact with the collection
//InferSchemaType allows you to infer the type of the  document from the schema you have defined
import {Schema,model,InferSchemaType} from 'mongoose';

//lowercase and trim normalises data before saving so you dont get near duplicate emails
//select:ffalse omits PasswwordHash from returned data when querying the database unless explicitly asked for
//trim removes whitesepace from the beginning and the end of the string helping preventing unnecessary differences caused by accodental spaces
const userSchema=new Schema(
    {
        name:{
            type: String,
            required:[true,'Name is required'],
            trim:true,
            minlength:[1,'Name is required'],
            maxlength:[80,'Name must be at most 80 characters']
        },
        email:{
            type:String,
            required:[true,'Email is required'],
            unique:true,
            lowercase: true,
            trim:true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email format is invalid'],
        },
        passwordHash:{
            type: String,
            required:[true,'Password hash is required'],
            select: false,
        },
    },
    //schema options which is additional behaviour for the schema
    {
        //adds createdAt and updatedAt fields automatically
        timestamps: true,
        //safety net if user document is ever sent  with res.json(user) the hash is stripped
        //backend does this toc onvert the user document to JSON so it can be sent to the front end
        toJSON:{
            //function called when converting the document to a JSON representation
            //_doc is the original Mongoose document and ret is the object that will be converted to JSON
            transform: (_doc,ret:Record<string,unknown>)=>{
                delete ret.passwordHash;
                //remove documents version key that Mongoose usually adds
                delete ret.__v;
                //return modified object that will be used in its JSON representation
                return ret;
            },
        },
    }
);

//create a  TypeScript types based on the sche,a
export type UserDocument=InferSchemaType<typeof userSchema>;
//createthe model for the schema to interact with user records by doing  e.g User.findOne({email})
export const User=model('User',userSchema);