import Producto from "../models/Producto.js";

const productoController = {
  // Listar todos los productos
  async listar(req, res) {
    try {
      //const productos = await Producto.find().sort({ createdAt: -1 });
      const productos = await Producto.find().sort({ numeroOrden: 1 }); // Ordenar por número

    //   Debug: verificar los valores de cada producto
      productos.forEach((prod) => {
        console.log(`Producto: ${prod.nombre}`);
        console.log(`  Stock Actual: ${prod.stockActual}`);
        console.log(`  Stock Mínimo: ${prod.stockMinimo}`);
        console.log(`  Tipo stockActual: ${typeof prod.stockActual}`);
        console.log(`  Tipo stockMinimo: ${typeof prod.stockMinimo}`);
        console.log("---");
      });

      res.render("productos/index", {
        titulo: "Stock Actual de Productos",
        productos: productos.map((prod) => ({
          id: prod._id,
          numeroOrden: prod.numeroOrden,
          nombre: prod.nombre,
          categoria: prod.categoria,
          precio: prod.precio,
          stockActual: Number(prod.stockActual), // Asegurar que sea número
          stockMinimo: Number(prod.stockMinimo), // Asegurar que sea número
        })),
      });
    } catch (error) {
      console.error("Error al listar productos:", error);
      res.status(500).send("Error al cargar los productos");
    }
  },

  // Mostrar formulario para nuevo producto
  nuevoForm(req, res) {
    res.render("productos/nuevo", {
      titulo: "Registrar Nuevo Producto",
      producto: {},
    });
  },

  // Guardar nuevo producto
  async guardar(req, res) {
    try {
      const { nombre, categoria, precio, stockActual, stockMinimo } = req.body;

      // Validar campos requeridos
      if (!nombre || !categoria || !precio || !stockActual) {
        return res.status(400).send("Todos los campos son requeridos");
      }

      const nuevoProducto = new Producto({
        nombre,
        categoria,
        precio: Number(precio),
        stockActual: Number(stockActual),
        stockMinimo: Number(stockMinimo),
      });

      await nuevoProducto.save();
      res.redirect("/productos");
    } catch (error) {
      console.error("Error al guardar producto:", error);
      // En lugar de renderizar error, mostrar mensaje simple
      res.status(500).send("Error al guardar el producto: " + error.message);
    }
  },

  // Mostrar formulario de edición
  async editarForm(req, res) {
    try {
      const producto = await Producto.findById(req.params.id);

      if (!producto) {
        return res.status(404).send("Producto no encontrado");
      }

      res.render("productos/editar", {
        titulo: "Editar Producto",
        producto: {
          id: producto._id,
          numeroOrden: producto.numeroOrden,
          nombre: producto.nombre,
          categoria: producto.categoria,
          precio: producto.precio,
          stockActual: producto.stockActual,
          stockMinimo: producto.stockMinimo,
        },
      });
    } catch (error) {
      console.error("Error al cargar producto:", error);
      res.status(500).send("Error al cargar el producto: " + error.message);
    }
  },

  // Actualizar producto
  async actualizar(req, res) {
    try {
      const { nombre, categoria, precio, stockActual, stockMinimo } = req.body;

      const producto = await Producto.findByIdAndUpdate(req.params.id, {
        nombre,
        categoria,
        precio: Number(precio),
        stockActual: Number(stockActual),
        stockMinimo: Number(stockMinimo),
      });

      if (!producto) {
        return res.status(404).send("Producto no encontrado");
      }

      res.redirect("/productos");
    } catch (error) {
      console.error("Error al actualizar producto:", error);
      res.status(500).send("Error al actualizar el producto: " + error.message);
    }
  },

  // Eliminar producto
  async eliminar(req, res) {
    try {
      const producto = await Producto.findByIdAndDelete(req.params.id);

      if (!producto) {
        return res.status(404).send("Producto no encontrado");
      }

      res.redirect("/productos");
    } catch (error) {
      console.error("Error al eliminar producto:", error);
      res.status(500).send("Error al eliminar el producto: " + error.message);
    }
  },
};

export default productoController;
