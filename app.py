from website import create_app

if __name__ == "__main__":
    create_app().run(host="0.0.0.0", debug=True, use_reloader=True, port=5001)
