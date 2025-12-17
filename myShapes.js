class Cube extends cgIShape {
    constructor(subdivisions) { super(); this.makeCube(subdivisions); }
    makeCube(subdivisions) {
        if (subdivisions < 1) subdivisions = 1;
        const step = 1 / subdivisions;
        for (let i = 0; i < subdivisions; i++) {
            let u0 = i * step, u1 = (i + 1) * step;
            for (let j = 0; j < subdivisions; j++) {
                let v0 = j * step, v1 = (j + 1) * step;
                this.addTriangle(u0-.5,v0-.5,.5, u1-.5,v0-.5,.5, u1-.5,v1-.5,.5); this.addTriangle(u0-.5,v0-.5,.5, u1-.5,v1-.5,.5, u0-.5,v1-.5,.5);
                this.addNormal(0,0,1,0,0,1,0,0,1); this.addNormal(0,0,1,0,0,1,0,0,1);
                this.adduv(u0,v0,u1,v0,u1,v1); this.adduv(u0,v0,u1,v1,u0,v1);
                this.addTriangle(u1-.5,v0-.5,-.5, u0-.5,v0-.5,-.5, u0-.5,v1-.5,-.5); this.addTriangle(u1-.5,v0-.5,-.5, u0-.5,v1-.5,-.5, u1-.5,v1-.5,-.5);
                this.addNormal(0,0,-1,0,0,-1,0,0,-1); this.addNormal(0,0,-1,0,0,-1,0,0,-1);
                this.adduv(u1,v0,u0,v0,u0,v1); this.adduv(u1,v0,u0,v1,u1,v1);
                this.addTriangle(u0-.5,.5,v1-.5, u1-.5,.5,v1-.5, u1-.5,.5,v0-.5); this.addTriangle(u0-.5,.5,v1-.5, u1-.5,.5,v0-.5, u0-.5,.5,v0-.5);
                this.addNormal(0,1,0,0,1,0,0,1,0); this.addNormal(0,1,0,0,1,0,0,1,0);
                this.adduv(u0,v1,u1,v1,u1,v0); this.adduv(u0,v1,u1,v0,u0,v0);
                this.addTriangle(u0-.5,-.5,v0-.5, u1-.5,-.5,v0-.5, u1-.5,-.5,v1-.5); this.addTriangle(u0-.5,-.5,v0-.5, u1-.5,-.5,v1-.5, u0-.5,-.5,v1-.5);
                this.addNormal(0,-1,0,0,-1,0,0,-1,0); this.addNormal(0,-1,0,0,-1,0,0,-1,0);
                this.adduv(u0,v0,u1,v0,u1,v1); this.adduv(u0,v0,u1,v1,u0,v1);
                this.addTriangle(.5,u0-.5,v0-.5, .5,u1-.5,v0-.5, .5,u1-.5,v1-.5); this.addTriangle(.5,u0-.5,v0-.5, .5,u1-.5,v1-.5, .5,u0-.5,v1-.5);
                this.addNormal(1,0,0,1,0,0,1,0,0); this.addNormal(1,0,0,1,0,0,1,0,0);
                this.adduv(u0,v0,u1,v0,u1,v1); this.adduv(u0,v0,u1,v1,u0,v1);
                this.addTriangle(-.5,u1-.5,v0-.5, -.5,u0-.5,v0-.5, -.5,u0-.5,v1-.5); this.addTriangle(-.5,u1-.5,v0-.5, -.5,u0-.5,v1-.5, -.5,u1-.5,v1-.5);
                this.addNormal(-1,0,0,-1,0,0,-1,0,0); this.addNormal(-1,0,0,-1,0,0,-1,0,0);
                this.adduv(u1,v0,u0,v0,u0,v1); this.adduv(u1,v0,u0,v1,u1,v1);
            }
        }
    }
}

class Cylinder extends cgIShape {
    constructor(radDiv, hDiv) { super(); this.makeCylinder(radDiv, hDiv); }
    makeCylinder(rad, h) {
        if(rad<3) rad=3; if(h<1) h=1;
        let y0 = -0.5, y1 = 0.5;
        let dt = 2 * Math.PI / rad;
        let dh = 1.0 / h;
        for (let i = 0; i < rad; i++) {
            let t0 = i * dt; let t1 = (i + 1) * dt;
            let x0 = Math.cos(t0) * 0.5; let z0 = Math.sin(t0) * 0.5;
            let x1 = Math.cos(t1) * 0.5; let z1 = Math.sin(t1) * 0.5;
            for (let j = 0; j < h; j++) {
                let h0 = y0 + j * dh; let h1 = y0 + (j + 1) * dh;
                this.addTriangle(x0, h0, z0, x1, h0, z1, x0, h1, z0);
                this.addTriangle(x1, h0, z1, x1, h1, z1, x0, h1, z0);
                this.addNormal(x0, 0, z0, x1, 0, z1, x0, 0, z0);
                this.addNormal(x1, 0, z1, x1, 0, z1, x0, 0, z0);
                this.adduv(i/rad, j/h, (i+1)/rad, j/h, i/rad, (j+1)/h);
                this.adduv((i+1)/rad, j/h, (i+1)/rad, (j+1)/h, i/rad, (j+1)/h);
            }
            this.addTriangle(0, 0.5, 0, x1, 0.5, z1, x0, 0.5, z0);
            this.addNormal(0,1,0, 0,1,0, 0,1,0);
            this.adduv(0.5, 0.5, 0.5+x1, 0.5+z1, 0.5+x0, 0.5+z0);
            this.addTriangle(0, -0.5, 0, x0, -0.5, z0, x1, -0.5, z1);
            this.addNormal(0,-1,0, 0,-1,0, 0,-1,0);
            this.adduv(0.5, 0.5, 0.5+x0, 0.5+z0, 0.5+x1, 0.5+z1);
        }
    }
}

class Cone extends cgIShape {
    constructor(rad, h) { super(); this.makeCone(rad, h); }
    makeCone(rad, h) {
        if(rad<3) rad=3; if(h<1) h=1;
        let dt=2*Math.PI/rad, dh=1.0/h;
        for(let i=0; i<rad; i++) {
            let t0=i*dt, t1=(i+1)*dt;
            for(let j=0; j<h; j++) {
                let h0=-.5+j*dh, h1=-.5+(j+1)*dh;
                let r0=0.5*(1.0-j/h), r1=0.5*(1.0-(j+1)/h);
                let x00=Math.cos(t0)*r0, z00=Math.sin(t0)*r0;
                let x10=Math.cos(t1)*r0, z10=Math.sin(t1)*r0;
                let x01=Math.cos(t0)*r1, z01=Math.sin(t0)*r1;
                let x11=Math.cos(t1)*r1, z11=Math.sin(t1)*r1;
                let ny=0.5, nx0=Math.cos(t0), nz0=Math.sin(t0), nx1=Math.cos(t1), nz1=Math.sin(t1);
                this.addTriangle(x00,h0,z00, x10,h0,z10, x01,h1,z01); this.addNormal(nx0,ny,nz0, nx1,ny,nz1, nx0,ny,nz0);
                this.adduv(i/rad, j/h, (i+1)/rad, j/h, i/rad, (j+1)/h);
                this.addTriangle(x10,h0,z10, x11,h1,z11, x01,h1,z01); this.addNormal(nx1,ny,nz1, nx1,ny,nz1, nx0,ny,nz0);
                this.adduv((i+1)/rad, j/h, (i+1)/rad, (j+1)/h, i/rad, (j+1)/h);
            }
            // Bottom Cap - FIXES THE HOLE
            let x0=Math.cos(t0)*.5, z0=Math.sin(t0)*.5, x1=Math.cos(t1)*.5, z1=Math.sin(t1)*.5;
            this.addTriangle(0,-.5,0, x0,-.5,z0, x1,-.5,z1); 
            this.addNormal(0,-1,0,0,-1,0,0,-1,0); 
            this.adduv(0.5, 0.5, 0.5+x0, 0.5+z0, 0.5+x1, 0.5+z1);
        }
    }
}

class Sphere extends cgIShape {
    constructor(slices, stacks) { super(); this.makeSphere(slices, stacks); }
    makeSphere(slices, stacks) {
        if (slices < 3) slices = 3;
        if (stacks < 3) stacks = 3;
        let phiStep = Math.PI / stacks;
        let thetaStep = 2.0 * Math.PI / slices;
        for (let i = 0; i < stacks; i++) {
            let phi0 = i * phiStep; let phi1 = (i + 1) * phiStep;
            for (let j = 0; j < slices; j++) {
                let theta0 = j * thetaStep; let theta1 = (j + 1) * thetaStep;
                let x00 = Math.sin(phi0)*Math.cos(theta0), y00 = Math.cos(phi0), z00 = Math.sin(phi0)*Math.sin(theta0);
                let x10 = Math.sin(phi0)*Math.cos(theta1), y10 = Math.cos(phi0), z10 = Math.sin(phi0)*Math.sin(theta1);
                let x01 = Math.sin(phi1)*Math.cos(theta0), y01 = Math.cos(phi1), z01 = Math.sin(phi1)*Math.sin(theta0);
                let x11 = Math.sin(phi1)*Math.cos(theta1), y11 = Math.cos(phi1), z11 = Math.sin(phi1)*Math.sin(theta1);
                this.addTriangle(x00*.5,y00*.5,z00*.5, x01*.5,y01*.5,z01*.5, x10*.5,y10*.5,z10*.5);
                this.addNormal(x00,y00,z00, x01,y01,z01, x10,y10,z10);
                this.adduv(j/slices, i/stacks, j/slices, (i+1)/stacks, (j+1)/slices, i/stacks);
                this.addTriangle(x10*.5,y10*.5,z10*.5, x01*.5,y01*.5,z01*.5, x11*.5,y11*.5,z11*.5);
                this.addNormal(x10,y10,z10, x01,y01,z01, x11,y11,z11);
                this.adduv((j+1)/slices, i/stacks, j/slices, (i+1)/stacks, (j+1)/slices, (i+1)/stacks);
            }
        }
    }
}