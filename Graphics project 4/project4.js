//Isabella Burgess - u1408202

/**
 * @global
 * @type {WebGLRenderingContext}
 */
var gl;

// This function takes the pr ojection matrix, the translation, and two rotation angles (in radians) as input arguments.
// The two rotations are applied around x and y axes.
// It returns the combined 4x4 transformation matrix as an array in column-major order.
// The given projection matrix is also a 4x4 matrix stored as an array in column-major order.
// You can use the MatrixMult function defined in project4.html to multiply two 4x4 matrices in the same format.
function GetModelViewProjection( projectionMatrix, translationX, translationY, translationZ, rotationX, rotationY )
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
	var finalTranslation = MatrixMult( trans, rotationMatrix);
	var mvp = MatrixMult( projectionMatrix, finalTranslation );
	return mvp;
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
		this.showText = gl.getUniformLocation(this.prog, 'showText');
		this.swapBool = gl.getUniformLocation(this.prog, 'swapYZ');


		//initializes the attribute values and links them to the shaders
		this.vertPos = gl.getAttribLocation( this.prog, 'pos');
		this.txc = gl.getAttribLocation( this.prog, 'txc');
		this.sampler =  gl.getUniformLocation(this.prog, 'tex');
		this.textureExist = gl.getUniformLocation(this.prog, 'textureExist');
		
 
		gl.useProgram(this.prog);
		gl.uniform1i(this.showText, 1);
		gl.uniform1i(this.sampler, 0);
		gl.uniform1i(this.textureExist, 0);

		this.vertBuffer = gl.createBuffer();
		this.texBuffer = gl.createBuffer();

	}
	
	// This method is called every time the user opens an OBJ file.
	// The arguments of this function is an array of 3D vertex positions
	// and an array of 2D texture coordinates.
	// Every item in these arrays is a floating point value, representing one
	// coordinate of the vertex position or texture coordinate.
	// Every three consecutive elements in the vertPos array forms one vertex
	// position and every three consecutive vertex positions form a triangle.
	// Similarly, every two consecutive elements in the texCoords array
	// form the texture coordinate of a vertex.
	// Note that this method can be called multiple times.
	setMesh( vertPos, texCoords )
	{
		//calculates the number of triangeles
		this.numTriangles = vertPos.length / 3;

		// Initialize the attribute buffer that runs through each vertex and links 
		// it to the array of given vertex positions
		gl.bindBuffer(gl.ARRAY_BUFFER, this.vertBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertPos), gl.STATIC_DRAW);

		gl.bindBuffer(gl.ARRAY_BUFFER, this.texBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(texCoords), gl.STATIC_DRAW);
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
	// The argument is the transformation matrix, the same matrix returned
	// by the GetModelViewProjection function above.
	draw( trans )
	{
		gl.useProgram( this.prog );
		gl.uniformMatrix4fv( this.mvp, false, trans );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.texBuffer );
		gl.vertexAttribPointer( this.txc, 2, gl.FLOAT, false, 0, 0 );
		gl.enableVertexAttribArray( this.txc );
		gl.bindBuffer( gl.ARRAY_BUFFER, this.texBuffer );

		// [TO-DO] Complete the WebGL initializations before drawing
		gl.useProgram( this.prog );
		gl.uniformMatrix4fv( this.mvp, false, trans );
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
	
}

// Vertex Shader
var meshVS = `
	attribute vec3 pos;
	attribute vec2 txc;
	uniform int swapYZ; 

	uniform mat4 mvp;

	varying vec2 texCoord;
	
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
	}
`;

// Fragment Shader
var meshFS = `
	precision mediump float;
	uniform int showText; 
	uniform int textureExist;

	uniform sampler2D tex;
	varying vec2 texCoord;
	void main()
	{
		if(textureExist == 0)
		{
			gl_FragColor = vec4(1,gl_FragCoord.z*gl_FragCoord.z,0,1);

		}

		else
		{
			if(showText == 1)
			{
				gl_FragColor = texture2D(tex, texCoord);		
			}

			else{
				gl_FragColor = vec4(1,gl_FragCoord.z*gl_FragCoord.z,0,1);
			}
		}		

	}
`;