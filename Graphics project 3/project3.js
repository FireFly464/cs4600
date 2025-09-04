// [TO-DO] Complete the implementation of the following class and the vertex shader below.

class CurveDrawer {
	constructor()
	{
		this.prog = InitShaderProgram( curvesVS, curvesFS );

		this.mvp = gl.getUniformLocation(this.prog, 'mvp');

		this.t = gl.getAttribLocation( this.prog, 't');
		
		this.p0 = gl.getUniformLocation(this.prog, 'p0');
		this.p1 = gl.getUniformLocation(this.prog, 'p1');
		this.p2 = gl.getUniformLocation(this.prog, 'p2');
		this.p3 = gl.getUniformLocation(this.prog, 'p3');


		// Initialize the attribute buffer
		this.steps = 100;
		var tv = [];
		for ( var i=0; i<this.steps; ++i ) {
			tv.push( i / (this.steps-1) );
		}

		// for the vertex attribute we need.
		// Create the vertex buffer object
		this.buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(tv), gl.STATIC_DRAW);
	}

	setViewport( width, height )
	{

		var trans = [ 2/width,0,0,0,  0,-2/height,0,0, 0,0,1,0, -1,1,0,1 ];
		gl.useProgram( this.prog );	// Bind the program
		gl.uniformMatrix4fv( this.mvp, false, trans );
	}

	updatePoints( pt )
	{
	
		gl.useProgram(this.prog);
		var x = pt[0].getAttribute("cx");
		var y = pt[0].getAttribute("cy");

		gl.uniform2fv(this.p0, [x, y]);

		var x = pt[1].getAttribute("cx");
		var y = pt[1].getAttribute("cy");

		gl.uniform2fv(this.p1, [x, y]);

		var x = pt[2].getAttribute("cx");
		var y = pt[2].getAttribute("cy");

		gl.uniform2fv(this.p2, [x, y]);

		var x = pt[3].getAttribute("cx");
		var y = pt[3].getAttribute("cy");

		gl.uniform2fv(this.p3, [x, y]);

	}
	draw()
	{

		gl.useProgram( this.prog );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.buffer );
		gl.vertexAttribPointer( this.buffer, 1, gl.FLOAT, false, 0, 0 );
		gl.enableVertexAttribArray( this.buffer );
		gl.drawArrays( gl.LINE_STRIP, 0, 100 );
	}
}

// Vertex Shader
var curvesVS = `
	attribute float t;
	uniform mat4 mvp;
	uniform vec2 p0;
	uniform vec2 p1;
	uniform vec2 p2;
	uniform vec2 p3;
	void main()
	{
		// [TO-DO] Replace the following with the proper vertex shader code
		gl_Position = mvp * vec4((pow((1.0 - t),3.0) * p0) + 3.0 * (pow((1.0 - t), 2.0) * t * p1) + 3.0*((1.0 - t) * pow(t, 2.0) * p2) + pow(t, 3.0)*p3, 0 , 1);
	}
`;

// Fragment Shader
var curvesFS = `
	precision mediump float;
	void main()
	{
		gl_FragColor = vec4(1,0,0,1);
	}
`;