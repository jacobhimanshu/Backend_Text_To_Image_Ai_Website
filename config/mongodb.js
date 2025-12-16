
// import mongoose from "mongoose";

// const connectDB = async () => {

//         mongoose.connection.on('connected', ()=>{
//            console.log("✅ Database Connected Successfully"); 
//         })
//         await mongoose.connect(`${process.env.MONGODB_URI}/ImageZ`)

        
// }

// export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
      `${process.env.MONGODB_URI}/ImageH`
    );

    console.log(` MongoDB Connected: ${conn.connection.host}`);

  } catch (error) {
    console.error(" MongoDB connection failed:", error.message);
    process.exit(1); // app crash if DB not connected
  }
};

export default connectDB;
