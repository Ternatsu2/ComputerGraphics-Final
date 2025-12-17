class cgIShape {
    constructor () {
        this.points = [];
        this.bary = [];
        this.indices = [];
        this.normals=[];
        this.uv = [];
    }
    addTriangle (x0,y0,z0,x1,y1,z1,x2,y2,z2) {
        var nverts = this.points.length / 3;
        this.points.push(x0, y0, z0);
        this.indices.push(nverts);
        this.points.push(x1, y1, z1);
        this.indices.push(nverts+1);
        this.points.push(x2, y2, z2);
        this.indices.push(nverts+2);
    }
    addNormal (x0,y0,z0,x1,y1,z1,x2,y2,z2) {
        this.normals.push(x0, y0, z0);
        this.normals.push(x1, y1, z1);
        this.normals.push(x2, y2, z2);
    }
    adduv (u0, v0, u1, v1, u2, v2) {
        this.uv.push(u0, v0);
        this.uv.push(u1, v1);
        this.uv.push(u2, v2);
    }
}
function radians(degrees) { return degrees * (Math.PI/180); }