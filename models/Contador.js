import mongoose from 'mongoose';

const contadorSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        unique: true
    },
    secuencia: {
        type: Number,
        default: 0
    }
});

const Contador = mongoose.model('Contador', contadorSchema);
export default Contador;