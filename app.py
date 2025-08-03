import json
from flask import Flask, render_template

app = Flask(__name__)

def load_products():
    with open('data/products.json') as f:
        return json.load(f)

@app.route('/products')
def products():
    products = load_products()
    return render_template('products.html', products=products)
@app.route('/product/<int:product_id>')
def product_detail(product_id):
    products = load_products()
    product = next((p for p in products if p["id"] == product_id), None)
    return render_template('product_detail.html', product=product)
