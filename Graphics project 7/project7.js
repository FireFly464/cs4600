// This function takes the translation and two rotation angles (in radians) as input arguments.
// The two rotations are applied around x and y axes.
// It returns the combined 4x4 transformation matrix as an array in column-major order.
// You can use the MatrixMult function defined in project5.html to multiply two 4x4 matrices in the same format.
function GetModelViewMatrix( translationX, translationY, translationZ, rotationX, rotationY )
{
	var trans = [
		1, 0, 0, 0,
		0, 1, 0, 0,
		0, 0, 1, 0,
		translationX, translationY, translationZ, 1
	];

	var rotX = [
		1, 0, 0, 0,
		0, Math.cos(rotationX), Math.sin(rotationX), 0,
		0, -Math.sin(rotationX), Math.cos(rotationX), 0,
		0, 0, 0, 1
	]

	var rotY = [
		Math.cos(rotationY), 0, -Math.sin(rotationY), 0,
		0, 1, 0, 0,
		Math.sin(rotationY), 0, Math.cos(rotationY), 0,
		0, 0, 0, 1
	]

	//Multiply the rotation matricies together into a final rotation matrix
	var rotationMatrix = MatrixMult(rotX, rotY);
	var mv = MatrixMult( trans, rotationMatrix);

	return mv;
}


// [TO-DO] Complete the implementation of the following class.

class MeshDrawer
{
	// The constructor is a good place for taking care of the necessary initializations.
	constructor()
	{
		this.prog = InitShaderProgram( meshVS, meshFS );

		//Initializes the uniform values
		this.mvp = gl.getUniformLocation(this.prog, 'mvp');
		this.mv = gl.getUniformLocation(this.prog, 'mv');
		this.getLightDir = gl.getUniformLocation(this.prog, 'lightDir');


		this.showText = gl.getUniformLocation(this.prog, 'showText');
		this.swapBool = gl.getUniformLocation(this.prog, 'swapYZ');


		//initializes the attribute values and links them to the shaders
		this.vertPos = gl.getAttribLocation( this.prog, 'pos');
		this.txc = gl.getAttribLocation( this.prog, 'txc');
		this.normal = gl.getAttribLocation(this.prog, 'norm');

		this.sampler =  gl.getUniformLocation(this.prog, 'tex');
		this.textureExist = gl.getUniformLocation(this.prog, 'textureExist');
		

		this.shine = gl.getUniformLocation(this.prog, 'shine');
 
		gl.useProgram(this.prog);
		gl.uniform1i(this.showText, 1);
		gl.uniform1i(this.sampler, 0);
		gl.uniform1i(this.textureExist, 0);
		gl.uniform3f(this.getLightDir, 0, 0, 0);



		this.vertBuffer = gl.createBuffer();
		this.texBuffer = gl.createBuffer();
		this.normBuffer = gl.createBuffer();

	}
	
	// This method is called every time the user opens an OBJ file.
	// The arguments of this function is an array of 3D vertex positions,
	// an array of 2D texture coordinates, and an array of vertex normals.
	// Every item in these arrays is a floating point value, representing one
	// coordinate of the vertex position or texture coordinate.
	// Every three consecutive elements in the vertPos array forms one vertex
	// position and every three consecutive vertex positions form a triangle.
	// Similarly, every two consecutive elements in the texCoords array
	// form the texture coordinate of a vertex and every three consecutive 
	// elements in the normals array form a vertex normal.
	// Note that this method can be called multiple times.
	setMesh( vertPos, texCoords, normals )	{
		//calculates the number of triangeles
		this.numTriangles = vertPos.length / 3;

		// Initialize the attribute buffer that runs through each vertex and links 
		// it to the array of given vertex positions
		gl.bindBuffer(gl.ARRAY_BUFFER, this.vertBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertPos), gl.STATIC_DRAW);

		gl.bindBuffer(gl.ARRAY_BUFFER, this.texBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(texCoords), gl.STATIC_DRAW);

		gl.bindBuffer(gl.ARRAY_BUFFER, this.normBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normals), gl.STATIC_DRAW);
	}
	
	
	// This method is called when the user changes the state of the
	// "Swap Y-Z Axes" checkbox. 
	// The argument is a boolean that indicates if the checkbox is checked.
	swapYZ( swap )
	{
		// [TO-DO] Set the uniform parameter(s) of the vertex shader
		gl.useProgram(this.prog);

		if(swap == true){
			gl.uniform1i(this.swapBool, 1);
		}

		else{
			gl.uniform1i(this.swapBool, 0);
		}
	}
	
	// This method is called to draw the triangular mesh.
	// The arguments are the model-view-projection transformation matrixMVP,
	// the model-view transformation matrixMV, the same matrix returned
	// by the GetModelViewProjection function above, and the normal
	// transformation matrix, which is the inverse-transpose of matrixMV.
	draw( matrixMVP, matrixMV, matrixNormal )
	{
		gl.useProgram( this.prog );
		gl.uniformMatrix4fv( this.mvp, false, matrixMVP );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.texBuffer );
		gl.vertexAttribPointer( this.txc, 2, gl.FLOAT, false, 0, 0 );
		gl.enableVertexAttribArray( this.txc );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.texBuffer );

		// gl.useProgram( this.prog );
		// gl.uniformMatrix4fv( this.mv, false, matrixMV );
		// gl.bindBuffer( gl.ARRAY_BUFFER, this.normBuffer );
		// gl.vertexAttribPointer( this.normal, 3, gl.FLOAT, false, 0, 0 );
		// gl.enableVertexAttribArray( this.normal );
		// gl.bindBuffer( gl.ARRAY_BUFFER, this.normalBuffer );

		gl.useProgram( this.prog );
		gl.uniformMatrix4fv( this.mv, false, matrixNormal );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.normBuffer );
		gl.vertexAttribPointer( this.normal, 3, gl.FLOAT, false, 0, 0 );
		gl.enableVertexAttribArray( this.normal );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.normalBuffer );

		// [TO-DO] Complete the WebGL initializations before drawing
		gl.useProgram( this.prog );
		gl.uniformMatrix4fv( this.mvp, false, matrixMVP );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.vertBuffer );
		gl.vertexAttribPointer( this.vertPos, 3, gl.FLOAT, false, 0, 0 );
		gl.enableVertexAttribArray( this.vertPos );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.vertBuffer );


		gl.drawArrays( gl.TRIANGLES, 0, this.numTriangles );

 

	}

	// This method is called to set the texture of the mesh.
	// The argument is an HTML IMG element containing the texture data.
	setTexture( img )
	{
		gl.useProgram( this.prog );
		gl.uniform1i(this.textureExist, 1);

		// [TO-DO] Bind the texture
		const currentTex = gl.createTexture();
		gl.bindTexture(gl.TEXTURE_2D, currentTex);

		// You can set the texture image data using the following command.
		gl.texImage2D( gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img );

		gl.generateMipmap(gl.TEXTURE_2D);
		// [TO-DO] Now that we have a texture, it might be a good idea to set
		// some uniform parameter(s) of the fragment shader, so that it uses the texture.

		gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
		gl.activeTexture( gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, currentTex);
	}
	
	// This method is called when the user changes the state of the
	// "Show Texture" checkbox. 
	// The argument is a boolean that indicates if the checkbox is checked.
	showTexture( show )
	{
		gl.useProgram(this.prog);

		if(show == true){
			gl.uniform1i(this.showText, 1);
		}

		else{
			gl.uniform1i(this.showText, 0);
		}

	}
	
	// This method is called to set the incoming light direction
	setLightDir( x, y, z )
	{
		gl.useProgram(this.prog);

		gl.uniform3f(this.getLightDir, x, y, z);
		// [TO-DO] set the uniform parameter(s) of the fragment shader to specify the light direction.
	}
	
	// This method is called to set the shininess of the material
	setShininess( shininess )
	{
		gl.useProgram(this.prog);

		gl.uniform1f(this.shine, shininess);
		// [TO-DO] set the uniform parameter(s) of the fragment shader to specify the shininess.
	}
}



// This function is called for every step of the simulation.W
// Its job is to advance the simulation for the given time step duration dt.
// It updates the given positions and velocities.
function SimTimeStep( dt, positions, velocities, springs, stiffness, damping, particleMass, gravity, restitution )
{
	var forces = Array( positions.length ); // The total for per particle
	var acc = Array( positions.length );


	// Compute the total force of each particle
	for ( var i = 0; i < forces.length; i++ ) 
	{
		var tempVec =   new Vec3(0, 0, 0);;

		forces[i] =  new Vec3(0, 0, 0);
		forces[i] = forces[i].add(gravity.mul(particleMass));
	}

	for ( var currentSpring = 0; currentSpring < springs.length; currentSpring++ ){
		var partI = springs[currentSpring].p0;
		var partJ = springs[currentSpring].p1;
		var restValue = springs[currentSpring].rest;

		var posI = positions[partI];
		var posJ = positions[partJ];

		var velI = velocities[partI];
		var velJ = velocities[partJ];


		var springLength = (posJ.sub(posI)).len();
		var springDirection = (posJ.sub(posI)).div(springLength);

		var springForceP1 = stiffness*(springLength - restValue);
		var springForce = springDirection.mul(springForceP1);

		var lengthChange = (velJ.sub(velI)).dot(springDirection);

		var dampingForce = springDirection.mul(damping*lengthChange);

		var combinedForces = springForce.add(dampingForce);
		forces[partI] = forces[partI].add(combinedForces);
		forces[partJ] = forces[partJ].sub(combinedForces);
	}
	
	// Update positions and velocities
	for ( var i = 0; i < acc.length; i++ ) 
	{
		acc[i] = forces[i].div(particleMass);
	
		velocities[i].inc(acc[i].mul(dt));

		positions[i].inc(velocities[i].mul(dt));
	
		// Handle collisions

		if(positions[i].y < -1)
		{
			var h = positions[i].y - (-1);

			positions[i].y = restitution*h + (-1);
			velocities[i].y = (-restitution)*velocities[i].y;
		}

		if(positions[i].y > 1)
		{
			var h = positions[i].y - (1);
	
			positions[i].y = restitution*h + (1);
			velocities[i].y = (-restitution)*velocities[i].y;
		}

		if(positions[i].z < -1)
		{
			var h = positions[i].z - (-1);
	
			positions[i].z = restitution*h + (-1);
			velocities[i].z = (-restitution)*velocities[i].z;
		}
	
		if(positions[i].z > 1)
		{
			var h = positions[i].z - (1);
		
			positions[i].z = restitution*h + (1);
			velocities[i].z = (-restitution)*velocities[i].z;
		}

		if(positions[i].x < -1)
		{
			var h = positions[i].x - (-1);
		
			positions[i].x = restitution*h + (-1);
			velocities[i].x = (-restitution)*velocities[i].x;
		}
		
		if(positions[i].x > 1)
		{
			var h = positions[i].x - (1);
		
			positions[i].x = restitution*h + (1);
			velocities[i].x = (-restitution)*velocities[i].x;
		}		
	}


}

// Vertex Shader
var meshVS = `
	attribute vec3 pos;
	attribute vec2 txc;
	attribute vec3 norm;

	uniform int swapYZ; 

	uniform mat4 mvp;

	varying vec2 texCoord;
	varying vec3 normal;
	
	void main()
	{
		float originalY = pos.y;
		float originalZ = pos.z;
		if(swapYZ == 1)
		{
			float y = pos.z ;
			float z = pos.y;
			float x = pos.x;

			gl_Position = mvp * vec4(x, y, z, 1);
		}

		else
		{
			gl_Position = mvp * vec4(pos, 1);
		}

		texCoord = txc;
		normal = norm;
		
	}
`;

// Fragment Shader
var meshFS = `
	precision mediump float;
	uniform int showText; 
	uniform int textureExist;
	varying vec3 normal; 

	uniform mat4 mv; 

	uniform sampler2D tex;
	varying vec2 texCoord;
	

	uniform float shine;
	uniform vec3 lightDir;

	uniform vec3 camera;



	void main()
	{
		vec3 reflectColor = vec3(1, 1, 1);
		vec3 lightIntensity = vec3(1, 1, 1);
		vec3 camera = vec3(0, 0, 0);
		vec3 ambientIntensity = vec3(1, 1, 1);


		vec3 h = normalize(lightDir);
		
		float cosPhi = pow(dot(normal, h), shine);

		float cosTheta = dot(normal, lightDir);
		vec3 tempTexture = vec3(1,1,1);

		vec3 givenTexture = vec3(texture2D(tex, texCoord).xyz);

		

		
		if(textureExist == 0)
		{
			gl_FragColor = vec4(lightIntensity*((cosTheta*tempTexture) + (reflectColor*cosPhi)), 1);
		}

		else
		{
			if(showText == 1)
			{
				gl_FragColor = vec4(lightIntensity*((cosTheta*givenTexture) + (reflectColor*cosPhi)), 1);
			}

			else
			{
				gl_FragColor = vec4(lightIntensity*((cosTheta*tempTexture) + (reflectColor*cosPhi)), 1);
			}
		}		

	}
`;