/*Name this  file gallery.js*/

function upDate(previewPic){
 
    console.log("Mouse over image");
    console.log("Alt text:", previewPic.alt);
    console.log("Image source:", previewPic.src);
    
    var img = document.getElementById("image");          
    img.style.backgroundImage = "url('" + previewPic.src + "')";
    img.innerHTML = previewPic.alt;  
  
	}

	function unDo(){
    
	console.log("Mouse left image");
  
    var img = document.getElementById("image");  
    img.style.backgroundImage = "url('')";    
    img.innerHTML = "Hover over an image below to display here.";
	}

function addTabFocus() {    

    console.log("Adding tabfocus attribute");

    var imgs = document.getElementsByClassName("preview");
    for (var i = 0; i < imgs.length; i++) {
        imgs[i].setAttribute("tabindex", "0");
        console.log("tabindex added to image:", i);
    }
}