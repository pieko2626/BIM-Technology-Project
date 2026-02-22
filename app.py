import io
import contextlib
import ifcopenshell
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

current_model = None

@app.route("/")
def home_page():
    return render_template("index.html")

@app.route('/import-ifc')
def import_page():
    return render_template('import-ifc.html')

@app.route('/animations')
def animations_page():
    return render_template('animations.html')

@app.route('/upload_file', methods = ['POST'])
def upload_file():
    global current_model

    if 'file' not in request.files:
        return jsonify({'status': 'error',
                        'message': 'brak pliku'})
    file = request.files['file']
    if file.filename == '':
        return jsonify({'status': 'error', 'message': 'nie wybrano pliku'})
    try:
        file_content = file.read().decode('utf-8')
        current_model = ifcopenshell.file.from_string(file_content)

        return jsonify({'status': 'success',
                        'message': 'model zaladowany'})
    
    except Exception as e:
        return jsonify({'status': 'error', 'message': f'blad pliku {str(e)}'})

@app.route('/run_analysis', methods = ['POST'])
def run_analysis():
    global current_model
    user_code = request.json.get('code')
    buffer = io.StringIO()

    if current_model is None:
        return jsonify({'output': 'wgraj plik ponownie',
                        'status': 'error'})
    try:
        local_context = {
            'model': current_model,
            'ifcopenshell': ifcopenshell
        }

        with contextlib.redirect_stdout(buffer):
            exec(user_code, {}, local_context)
        
        return jsonify({'output': buffer.getvalue(),
                        'status': 'success'})
    
    except Exception as e:
        return jsonify({'output': str(e), 'status': 'error'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)



