from flask import Flask
from .models import Base, engine

def create_app():
    
    # Create Database 
    Base.metadata.create_all(engine)
    
    # Initiate Flask App
    app = Flask(__name__)
    
    # Import Blue Prints
    from .routes import home
    app.register_blueprint(home)
    
    return app
