//Isabella Burgess, u1408202

/**
 * Composites a foreground image onto a background image with specified opacity and position.
 *
 * @param {ImageData} bgImg - The background image to be modified.
 * @param {ImageData} fgImg - The foreground image.
 * @param {number} fgOpac - The opacity of the foreground image (0.0 to 1.0).
 * @param {{x: number, y: number}} fgPos - The position of the foreground image in pixels. 
 *                                         It can be negative, and (0, 0) means the top-left 
 *                                         pixels of the foreground and background are aligned.
 *
 * @returns {void}
 */
function composite( bgImg, fgImg, fgOpac, fgPos )
{
    //Creates nicer looking variables
    let imgWidth = bgImg.width;
    let imgHeight = bgImg.height;

    //Iterates through each column of pixels in the total image
    for(let column = 0; column < imgWidth; column++)
    {
        let bgColumn = column + fgPos.x;
        let fgColumn = column;

        //Iterates through each row of pixels in the total image
        for(let row = 0; row < imgHeight; row++){
            
            let bgRow = row + fgPos.y;
            let fgRow = row;

            //Pulls the alpha values from the array and puts them into the correct format
            let bgAlpha = bgImg.data[((bgRow * imgWidth) + bgColumn) * 4 + 3]/255;
            let fgAlpha = (fgOpac*(fgImg.data[((fgRow * imgWidth) + fgColumn) * 4 + 3]))/255;

            //Calculates the final alpha value based on the bg and fg alpha values. 
            let finalAlpha = fgAlpha + (1 - fgAlpha) * bgAlpha;

            //If the value is outside the bounds, set it to zero to prevent wrapping.
            if(bgColumn > imgWidth || bgColumn < 0){
                finalAlpha = 0;
                continue;
            }
            
            //Iterate through each color
            for(let color = 0; color < 3; color++){

                //Pull the color values from the array 
                let bgColor = bgImg.data[((bgRow * imgWidth) + bgColumn)*4 + color];
                let fgColor = fgImg.data[((fgRow * imgWidth) + fgColumn)*4 + color];

                //Calculate the final color and alpha values and set them. 
                bgImg.data[((bgRow * imgWidth) + bgColumn) * 4 + color] = (fgAlpha*fgColor + (1 - fgAlpha) * bgColor);
                bgImg.data[((bgRow * imgWidth) + bgColumn) * 4 + 3] = finalAlpha*255;

            }
        }
    }
}
