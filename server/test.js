import mongoose from "mongoose";

const uri = "mongodb+srv://yuvro368_db_user:YOUR_PASSWORD@admin.nehmn6q.mongodb.net/?retryWrites=true&w=majority&appName=ADMIN";

mongoose.connect(uri)
.then(() => {
    console.log("Connected");
    process.exit(0);
})
.catch(err => {
    console.error(err);
    process.exit(1);
});