from flask import Flask
from .routes.loader import pdf_bp
from .routes.ask_ai import ask_bp
from flask_cors import CORS
import os
def create_app():
    app = Flask(__name__)
    CORS(
        app,
        resources={
            r"/*":{
                'origins':[
                    "http://localhost:3000"
                ]
            }
                   
        },
        allow_headers=['Content-Type','Authorization']
    )  
    app.register_blueprint(pdf_bp)
    app.register_blueprint(ask_bp)
    return app
