//u1408202 - Isabella Burgess

/**
 * Generates a 3x3 transformation matrix for 2D transformations.
 * The transformation first applies scale, then rotation, and finally translation.
 *
 * @param {number} positionX - The x-coordinate of the translation.
 * @param {number} positionY - The y-coordinate of the translation.
 * @param {number} rotation - The rotation angle in degrees.
 * @param {number} scale - The uniform scale factor applied to both x and y coordinates.
 * @returns {number[]} A 3x3 transformation matrix as an array of 9 values in column-major order.
 */
function GetTransform(positionX, positionY, rotation, scale) 
{

	//Convert the rotation variable into radians
	let radRotation = rotation*(Math.PI / 180);

	let matrix0 = Math.cos(radRotation) * scale;
	let matrix1 = Math.sin(radRotation) * scale;
	let matrix2 = 0;
	let matrix3 = (-Math.sin(radRotation)) * scale;
	let matrix4 = Math.cos(radRotation) * scale;
	let matrix5 = 0;
	let matrix6 = positionX;
	let matrix7 = positionY;
	let matrix8 = 1;


	return Array(matrix0, matrix1, matrix2, matrix3, matrix4, matrix5, matrix6, matrix7, matrix8);
	/*
	A reference for where each variable lands in the matrix.

	(Transformation Array)     
		[0][3][6]  
		[1][4][7] 
		[2][5][8]  
*/
}

/**
 * Combines two 3x3 transformation matrices into a single transformation matrix.
 * The returned transformation first applies `trans1` and then `trans2`.
 *
 * @param {number[]} trans1 - The first transformation matrix as an array of 9 values in column-major order.
 * @param {number[]} trans2 - The second transformation matrix as an array of 9 values in column-major order.
 * @returns {number[]} A new 3x3 transformation matrix as an array of 9 values in column-major order,
 *                     representing the combined transformation.
 */
function ApplyTransform(trans1, trans2) 
{ 
	//Multiplies trans2*trans1 and returns the resulting matrix.
	let final0 = (trans2[0]*trans1[0]) + (trans2[3]*trans1[1]) + (trans2[6]*trans1[2]); 
	let final1 = (trans2[1]*trans1[0]) + (trans2[4]*trans1[1]) + (trans2[7]*trans1[2]);
	let final2 = (trans2[2]*trans1[0]) + (trans2[5]*trans1[1]) + (trans2[8]*trans1[2]); 
	let final3 = (trans2[0]*trans1[3]) + (trans2[3]*trans1[4]) + (trans2[6]*trans1[5]);
	let final4 = (trans2[1]*trans1[3]) + (trans2[4]*trans1[4]) + (trans2[7]*trans1[5]);
	let final5 = (trans2[2]*trans1[3]) + (trans2[5]*trans1[4]) + (trans2[8]*trans1[5]);
	let final6 = (trans2[0]*trans1[6]) + (trans2[3]*trans1[7]) + (trans2[6]*trans1[8]);
	let final7 = (trans2[1]*trans1[6]) + (trans2[4]*trans1[7]) + (trans2[7]*trans1[8]);
	let final8 = (trans2[2]*trans1[6]) + (trans2[5]*trans1[7]) + (trans2[8]*trans1[8]);
	return Array( final0, final1, final2, final3, final4, final5, final6, final7, final8 );
	/*
		A reference for where each variable lands in each matrix.
		(final)       (t2)        (t1)
		[0][3][6]   [0][3][6]   [0][3][6]
		[1][4][7] = [1][4][7] * [1][4][7]
		[2][5][8]   [2][5][8]   [2][5][8]

*/
}
