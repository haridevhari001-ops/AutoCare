
import mongoose from 'mongoose';
import dns from 'node:dns';

dns.setServers(['8.8.8.8']);

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.CONNECTION_STRING, {
            dbName: 'Autocare'
        });

        console.log('MongoDB Connected Successfully!');
    } catch (error) {
        console.error('MongoDB Connection Failed:', error.message);
        process.exit(1);
    }
};

export default connectDB;
