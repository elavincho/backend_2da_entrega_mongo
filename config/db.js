// config/db.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config(); // Asegúrate que esta línea esté al inicio

export const conectarDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        
        if (!uri) {
            throw new Error('MONGO_URI no está definida en el archivo .env');
        }
        
        await mongoose.connect(uri);
        console.log('MongoDB conectado exitosamente');
    } catch (error) {
        console.error('Error al conectar a MongoDB:', error.message);
        process.exit(1); // Detiene la app si no hay conexión
    }
};