import mongoose from "mongoose";
import Contador from './Contador.js';

const productoSchema = new mongoose.Schema({
  numeroOrden: {
    type: Number,
    unique: true,
    index: true
  },
  nombre: {
    type: String,
    required: true
  },
  categoria: {
    type: String,
    required: true
  },
  numeroLote: {
    type: Number,
    required: true
  },
  vencimiento: {
    type: Date,
    required: true
  },
  precio: {
    type: Number,
    required: true
  },
  stockActual: {
    type: Number,
    required: true
  },
  stockMinimo: {
    type: Number,
    required: true
  }
}, {
  timestamps: true// agrega fechas de creación y modificación de documentos
});

// Middleware pre-save para auto-asignar número de orden
// Versión más simple - Obtener el último número y sumar 1
productoSchema.pre('save', async function() {
    if (this.isNew && !this.numeroOrden) {
        try {
            // Buscar el producto con el número de orden más alto
            const ultimoProducto = await mongoose.model('Producto').findOne()
                .sort({ numeroOrden: -1 })
                .select('numeroOrden');
            
            // Asignar el siguiente número (1 si no hay productos)
            this.numeroOrden = ultimoProducto ? ultimoProducto.numeroOrden + 1 : 1;
            
        } catch (error) {
            console.log(error);
        }
    } else {
        next();
    }
});

// Índice para búsquedas
productoSchema.index({ nombre: 'text', categoria: 'text' });

// Virtual para obtener el ID como string (en lugar de _id)
productoSchema.virtual('id').get(function() {
    return this._id.toString();
});

// Configurar para incluir virtuals en JSON
productoSchema.set('toJSON', { virtuals: true });
productoSchema.set('toObject', { virtuals: true });

const Producto = mongoose.model('Producto', productoSchema);
export default Producto;