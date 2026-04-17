from flask import Blueprint, jsonify, request
from middleware.auth_middleware import auth_middleware

dashboard_routes = Blueprint('dashboard', __name__)

@dashboard_routes.route('/dashboard', methods=['GET'])
@auth_middleware
def dashboard():
    return jsonify({
        "message": "Acceso autorizado",
        "user": request.user
    })