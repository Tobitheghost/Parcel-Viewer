from flask import render_template, Blueprint, request, make_response
from .querys import get_address_by_input, get_address_by_id
import logging

home = Blueprint("home", __name__, url_prefix="/")

@home.route('/')
def homepage():
    # get_address_by_input(7)
    return render_template("home.html", page_name="home")

@home.route("/search", methods=['POST', 'GEt'])
def search():
    data = request.form.get("address_input")
    logging.warn(data)
        
    if data:
        response_message = get_address_by_input(data)
    else: 
        response_message = [
            {"id":"", "address": ""}
        ]
    
    response = make_response(response_message)
    return response 

@home.route("/results", methods=['POST', 'GET'])
def results_():
    data = request.form.get("address_id")
    print("\ndata: ", data)
    logging.warn(data)
    if data:
        response = make_response(get_address_by_id(data))
    else:
        response = make_response({"message": "error"})
    return response