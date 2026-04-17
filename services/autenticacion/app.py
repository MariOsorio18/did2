from flask import Flask
from flask_cors import CORS
from routes.auth import auth_routes
from routes.dashboard import dashboard_routes
from routes.productos import productos_routes

app = Flask(__name__)

CORS(app)

app.register_blueprint(auth_routes, url_prefix='/api')
app.register_blueprint(dashboard_routes, url_prefix='/api')
app.register_blueprint(productos_routes, url_prefix='/api')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)