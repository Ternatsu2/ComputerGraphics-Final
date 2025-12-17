'use strict';

function gotKey(event) {
    var key = event.key;
    
    // Access variables attached to window in finalMain.js
    switch(key) {
        case 'a': case 'A':
            window.cameraAngle -= 0.1;
            break;
        case 'd': case 'D':
            window.cameraAngle += 0.1;
            break;
        case 'w': case 'W':
            window.cameraDist -= 0.5;
            break;
        case 's': case 'S':
            window.cameraDist += 0.5;
            break;
        case 'l': case 'L':
            window.lightX = (window.lightX === 3.0) ? -3.0 : 3.0;
            break;
    }
    // No need to call drawShapes here because we have an animation loop running
}