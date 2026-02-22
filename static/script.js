document.addEventListener('DOMContentLoaded', () =>{
    const inputElement = document.getElementById('file-input');
    const contentElement = document.getElementById('file-content');

    if(inputElement && contentElement){
        inputElement.addEventListener('change', (event) =>{
            const file = event.target.files[0];

            if (file) {
                const reader = new FileReader();

                reader.onload = (e) => {
                    const text = e.target.result;

                    contentElement.textContent = text;

                    contentElement.style.display = 'block';
                };
                reader.readAsText(file);
                uploadFileToPythonRAM(file);
            }
        });
    }

    if (document.getElementById('anim1')) {
        startAnimation1();
        startAnimation2();
        startAnimation3();
    }
});

async function uploadFileToPythonRAM(file){
    const formData = new FormData();
    formData.append('file', file);

    console.log('Wysylanie do pamieci RAM Pythona')

    try{
        const response = await fetch('/upload_file', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        console.log(data.message);
    } catch (error) {
        console.error('Blad wysylania', error);
    }
}

async function runPythonCode(){
    const codeInput = document.getElementById('python-code');
    const outputElement = document.getElementById('console-output');
    const userCode = codeInput.value;

    try{
        const response = await fetch('/run_analysis', {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify({code: userCode})
        });

        const data = await response.json();
        
        if (data.status == 'success'){
            outputElement.innerText = data.output;
            outputElement.style.color = "#00ff00";
        } else {
            outputElement.innerText = 'Error' + data.output;
            outputElement.style.color = "#ff4444";
        }
    } catch (error){
        console.error('Blad polaczenia!', error);
        outputElement.innerText = 'Blad polaczenia z serwerem';
    }
}

function startAnimation1() {
    const container = document.getElementById('anim1');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true }); 
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Zielona kostka 
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    camera.position.z = 2;

    function animate() {
        requestAnimationFrame(animate);
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
        renderer.render(scene, camera);
    }
    animate();
}

// Kula
function startAnimation2() {
    const container = document.getElementById('anim2');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(1, 1, 2);
    scene.add(light);

    // Czerwona Kula
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshPhongMaterial({ color: 0xff0000, shininess: 100 });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    camera.position.z = 3;

    function animate() {
        requestAnimationFrame(animate);
        sphere.rotation.y += 0.02; 
        sphere.position.y = Math.sin(Date.now() * 0.002) * 0.5; 
        renderer.render(scene, camera);
    }
    animate();
}

// Torus
function startAnimation3() {
    const container = document.getElementById('anim3');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
    geometry.scale(0.05, 0.05, 0.05); 
    
    const material = new THREE.MeshNormalMaterial();
    const torus = new THREE.Mesh(geometry, material);
    scene.add(torus);

    camera.position.z = 2;

    function animate() {
        requestAnimationFrame(animate);
        torus.rotation.x += 0.01;
        torus.rotation.z += 0.02;
        renderer.render(scene, camera);
    }
    animate();
}
