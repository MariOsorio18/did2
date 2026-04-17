from flask import Blueprint, request, jsonify
import mysql.connector

productos_routes = Blueprint('productos', __name__)

def get_db():
    return mysql.connector.connect(
        host="db-usuarios",
        user="root",
        password="root",
        database="usuarios_db"
    )

# 📥 AGREGAR PRODUCTO
@productos_routes.route('/productos', methods=['POST'])
def crear_producto():
    data = request.json

    db = get_db()
    cursor = db.cursor()

    query = """
    INSERT INTO productos (nombre, precio, stock, nuevo, imagen)
    VALUES (%s, %s, %s, %s, %s)
    """

    cursor.execute(query, (
        data['nombre'],
        data['precio'],
        data['stock'],
        data['nuevo'],
        data['imagen']
    ))

    db.commit()

    return jsonify({"message": "Producto creado"})


# 📤 OBTENER PRODUCTOS
@productos_routes.route('/productos', methods=['GET'])
def obtener_productos():
    db = get_db()
    cursor = db.cursor(dictionary=True)

    cursor.execute("SELECT * FROM productos")
    productos = cursor.fetchall()

    return jsonify(productos)