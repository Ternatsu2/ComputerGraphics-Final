'use strict';

let gl;
let program;
let floorVAO, sphereVAO, cylinderVAO, coneVAO, starVAO;
let myCube, mySphere, myCylinder, myCone;
let floorTexture;
let starCount = 2000; 

// EXPOSE GLOBALS FOR EVENT.JS
window.cameraAngle = 0.5;
window.cameraDist = 8.0;
window.lightX = 3.0;

// Matrices
let modelMatrix = glMatrix.mat4.create();
let viewMatrix = glMatrix.mat4.create();
let projectionMatrix = glMatrix.mat4.create();
let normalMatrix = glMatrix.mat3.create();

function createShapes() {
    myCube = new Cube(20);
    mySphere = new Sphere(40, 40);
    myCylinder = new Cylinder(40, 40);
    myCone = new Cone(40, 40);

    floorVAO = bindVAO(myCube, program);
    sphereVAO = bindVAO(mySphere, program);
    cylinderVAO = bindVAO(myCylinder, program);
    coneVAO = bindVAO(myCone, program);
    
    createStars();
}

function createStars() {
    let starPoints = [];
    let starNormals = []; 
    let starUVs = [];     

    for(let i=0; i<starCount; i++) {
        let theta = Math.random() * 2 * Math.PI;
        let phi = Math.acos(2 * Math.random() - 1);
        let r = 40.0 + Math.random() * 10.0;

        let x = r * Math.sin(phi) * Math.cos(theta);
        let y = r * Math.sin(phi) * Math.sin(theta);
        let z = r * Math.cos(phi);

        starPoints.push(x, y, z);
        starNormals.push(0, 1, 0); 
        starUVs.push(0, 0);       
    }

    let vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    let vBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(starPoints), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexPosition);
    gl.vertexAttribPointer(program.aVertexPosition, 3, gl.FLOAT, false, 0, 0);
    let nBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(starNormals), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexNormal);
    gl.vertexAttribPointer(program.aVertexNormal, 3, gl.FLOAT, false, 0, 0);
    let uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(starUVs), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexUV);
    gl.vertexAttribPointer(program.aVertexUV, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    starVAO = { vao: vao, count: starCount };
}

function setUpCamera(program) {
    gl.useProgram(program);
    glMatrix.mat4.perspective(projectionMatrix, radians(45), gl.canvas.width / gl.canvas.height, 0.1, 100.0);
    gl.uniformMatrix4fv(program.uProjectionMatrix, false, projectionMatrix);
    
    // USE GLOBAL WINDOW VARIABLES
    let camX = Math.sin(window.cameraAngle) * window.cameraDist;
    let camZ = Math.cos(window.cameraAngle) * window.cameraDist;
    glMatrix.mat4.lookAt(viewMatrix, [camX, 4.0, camZ], [0, 0, 0], [0, 1, 0]);
    gl.uniformMatrix4fv(program.uViewMatrix, false, viewMatrix);
}

function setUpTextures(){
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    floorTexture = gl.createTexture();
    var worldImage = document.getElementById('world-texture');
    gl.bindTexture(gl.TEXTURE_2D, floorTexture);
    
    try {
        if (worldImage.naturalWidth > 0) {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, worldImage);
        } else {
            const w = [200, 200, 200, 255];
            const b = [100, 100, 100, 255];
            const data = new Uint8Array([...w, ...b, ...b, ...w]);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 2, 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
        }
    } catch (e) { }
    
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.bindTexture(gl.TEXTURE_2D, null);
}

function setMaterial(amb, diff, spec, shine, tex) {
    gl.uniform3fv(program.uAmbientMatColor, amb);
    gl.uniform3fv(program.uDiffuseMatColor, diff);
    gl.uniform3fv(program.uSpecularMatColor, spec);
    gl.uniform1f(program.uShininess, shine);
    gl.uniform1i(program.uUseTexture, tex);
}

function sendMatrices(m) {
    gl.uniformMatrix4fv(program.uModelMatrix, false, m);
    let mv = glMatrix.mat4.create();
    glMatrix.mat4.multiply(mv, viewMatrix, m);
    glMatrix.mat3.normalFromMat4(normalMatrix, mv);
    gl.uniformMatrix3fv(program.uNormalMatrix, false, normalMatrix);
}

// MAKE DRAW AVAILABLE GLOBALLY
window.drawShapes = function() {
    // Clear to BLACK
    gl.clearColor(0.0, 0.0, 0.0, 1.0); 
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

    setUpCamera(program);

    let lightPosView = glMatrix.vec3.create();
    glMatrix.vec3.transformMat4(lightPosView, [window.lightX, 10.0, 10.0], viewMatrix);
    gl.uniform3fv(program.uLightPos, lightPosView);
    gl.uniform3fv(program.uDiffuseLightColor, [1.0, 1.0, 1.0]);
    gl.uniform3fv(program.uSpecularLightColor, [1.0, 1.0, 1.0]);

    // STARS
    if(starVAO) {
        gl.bindVertexArray(starVAO.vao);
        gl.uniform3fv(program.uAmbientLightColor, [1.0, 1.0, 1.0]); 
        setMaterial([1.0,1.0,1.0], [0.0,0.0,0.0], [0.0,0.0,0.0], 1.0, false);
        let mStars = glMatrix.mat4.create(); 
        sendMatrices(mStars);
        gl.drawArrays(gl.POINTS, 0, starVAO.count);
    }

    gl.uniform3fv(program.uAmbientLightColor, [0.3, 0.3, 0.3]);

    // MOON
    gl.bindVertexArray(sphereVAO);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, floorTexture);
    gl.uniform1i(program.uSampler, 0);
    setMaterial([0.8,0.8,0.8], [0.8,0.8,0.8], [0.0,0.0,0.0], 1.0, true);
    let m = glMatrix.mat4.create();
    glMatrix.mat4.translate(m, m, [0, -2.5, 0]); 
    glMatrix.mat4.scale(m, m, [7.0, 4.0, 7.0]);   
    sendMatrices(m);
    gl.drawElements(gl.TRIANGLES, mySphere.indices.length, gl.UNSIGNED_SHORT, 0);

    // ROCKET
    gl.bindVertexArray(cylinderVAO);
    setMaterial([0.6,0.6,0.7], [0.5,0.5,0.6], [1.0,1.0,1.0], 100.0, false); 
    glMatrix.mat4.identity(m);
    
    // UPDATED HOVER: Center Y moved from 0.5 to 2.2
    // This ensures the bottom of the rocket never touches the moon
    let hover = Math.sin(Date.now() / 500) * 0.2;
    glMatrix.mat4.translate(m, m, [0, 2.2 + hover, 0]); 
    
    let mRocketGroup = glMatrix.mat4.clone(m); 

    let mBody = glMatrix.mat4.clone(mRocketGroup);
    glMatrix.mat4.scale(mBody, mBody, [0.8, 3.0, 0.8]); 
    sendMatrices(mBody);
    gl.drawElements(gl.TRIANGLES, myCylinder.indices.length, gl.UNSIGNED_SHORT, 0);

    gl.bindVertexArray(coneVAO);
    setMaterial([0.8,0.0,0.0], [0.9,0.0,0.0], [1.0,1.0,1.0], 50.0, false);
    let mNose = glMatrix.mat4.clone(mRocketGroup);
    glMatrix.mat4.translate(mNose, mNose, [0, 1.5, 0]); 
    glMatrix.mat4.scale(mNose, mNose, [0.8, 1.5, 0.8]); 
    sendMatrices(mNose);
    gl.drawElements(gl.TRIANGLES, myCone.indices.length, gl.UNSIGNED_SHORT, 0);

    setMaterial([0.8,0.0,0.0], [0.9,0.0,0.0], [1.0,1.0,1.0], 50.0, false);
    for(let i = 0; i < 3; i++) {
        let mFin = glMatrix.mat4.clone(mRocketGroup);
        glMatrix.mat4.rotateY(mFin, mFin, radians(i * 120)); 
        glMatrix.mat4.translate(mFin, mFin, [0.4, -1.0, 0]); 
        glMatrix.mat4.scale(mFin, mFin, [0.5, 1.0, 0.1]); 
        sendMatrices(mFin);
        gl.drawElements(gl.TRIANGLES, myCone.indices.length, gl.UNSIGNED_SHORT, 0);
    }
    
    gl.bindVertexArray(sphereVAO);
    setMaterial([0.0,0.5,0.8], [0.0,0.8,1.0], [1.0,1.0,1.0], 90.0, false);
    let mWindow = glMatrix.mat4.clone(mRocketGroup);
    glMatrix.mat4.translate(mWindow, mWindow, [0, 0.5, 0.35]); 
    glMatrix.mat4.scale(mWindow, mWindow, [0.3, 0.3, 0.3]); 
    sendMatrices(mWindow);
    gl.drawElements(gl.TRIANGLES, mySphere.indices.length, gl.UNSIGNED_SHORT, 0);
    
    requestAnimationFrame(window.drawShapes);
}

function initPrograms() {
    program = initProgram('phong-V', 'phong-F');
    gl.useProgram(program);
    program.aVertexPosition = gl.getAttribLocation(program, 'aVertexPosition');
    program.aVertexNormal = gl.getAttribLocation(program, 'aVertexNormal');
    program.aVertexUV = gl.getAttribLocation(program, 'aVertexUV');
    program.uModelMatrix = gl.getUniformLocation(program, 'uModelMatrix');
    program.uViewMatrix = gl.getUniformLocation(program, 'uViewMatrix');
    program.uProjectionMatrix = gl.getUniformLocation(program, 'uProjectionMatrix');
    program.uNormalMatrix = gl.getUniformLocation(program, 'uNormalMatrix');
    program.uLightPos = gl.getUniformLocation(program, 'uLightPos');
    program.uAmbientLightColor = gl.getUniformLocation(program, 'uAmbientLightColor');
    program.uDiffuseLightColor = gl.getUniformLocation(program, 'uDiffuseLightColor');
    program.uSpecularLightColor = gl.getUniformLocation(program, 'uSpecularLightColor');
    program.uAmbientMatColor = gl.getUniformLocation(program, 'uAmbientMatColor');
    program.uDiffuseMatColor = gl.getUniformLocation(program, 'uDiffuseMatColor');
    program.uSpecularMatColor = gl.getUniformLocation(program, 'uSpecularMatColor');
    program.uShininess = gl.getUniformLocation(program, 'uShininess');
    program.uUseTexture = gl.getUniformLocation(program, 'uUseTexture');
    program.uSampler = gl.getUniformLocation(program, 'uSampler');
}

function bindVAO(shape, program) {
    let vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    let vBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.points), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexPosition);
    gl.vertexAttribPointer(program.aVertexPosition, 3, gl.FLOAT, false, 0, 0);
    let nBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, nBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.normals), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexNormal);
    gl.vertexAttribPointer(program.aVertexNormal, 3, gl.FLOAT, false, 0, 0);
    let uvBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(shape.uv), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(program.aVertexUV);
    gl.vertexAttribPointer(program.aVertexUV, 2, gl.FLOAT, false, 0, 0);
    let iBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, iBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(shape.indices), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return vao;
}

function initProgram(vId, fId) {
    let vShader = getShader(vId);
    let fShader = getShader(fId);
    let p = gl.createProgram();
    gl.attachShader(p, vShader);
    gl.attachShader(p, fShader);
    gl.linkProgram(p);
    return p;
}

function getShader(id) {
    let script = document.getElementById(id);
    let s = gl.createShader(script.type === 'x-shader/x-vertex' ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER);
    gl.shaderSource(s, script.text.trim());
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
}

function init() {
    let c = document.getElementById('webgl-canvas');
    gl = c.getContext('webgl2');
    gl.clearColor(0, 0, 0, 1);
    gl.enable(gl.DEPTH_TEST);
    initPrograms();
    createShapes();
    setUpTextures();
    // Register the key listener
    window.addEventListener('keydown', gotKey, false);
    window.drawShapes();
}