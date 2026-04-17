from flask import Blueprint, request, jsonify
import bcrypt
from models.user import get_user_by_email, create_user
from utils.jwt_handler import generar_token

auth_routes = Blueprint('auth', __name__)

@auth_routes.route('/register', methods=['POST'])
def register():
    data = request.json

    hashed = bcrypt.hashpw(data['password'].encode('utf-8'), bcrypt.gensalt())

    create_user(
        data['nombre'],
        data['email'],
        hashed.decode('utf-8')
    )

    return jsonify({"message": "Usuario creado"})


@auth_routes.route('/login', methods=['POST'])
def login():
    data = request.json

    user = get_user_by_email(data['email'])

    if not user:
        return jsonify({"message": "Usuario no encontrado"}), 404

    if not bcrypt.checkpw(data['password'].encode('utf-8'), user['password'].encode('utf-8')):
        return jsonify({"message": "Contraseña incorrecta"}), 401

    token = generar_token(user)

    return jsonify({"token": token})