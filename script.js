
// ======================================================================================= //
//                             I D E A  1 :  N A V   H I G H L I G H T                     //
// ======================================================================================= //
// Current: changes color only on hover 
// Upgrade: nav color remains changed after click or scroll
// Purpose: helps users know which page they are on

// ------------------------------------------------------------------- //
// --------------- N A V  H I G H L I G H T : C L I C K -------------- //
// ------------------------------------------------------------------- //
    // 1. Assign ID to html
    // 2. Select using getElementById
        const homeLink = document.getElementById("nav-home");
        const photosLink = document.getElementById("nav-photos");
        const contactLink = document.getElementById("nav-contact");

        console.log(homeLink);
        console.log(photosLink);
        console.log(contactLink);

    // 3. Change colour when clicked 
        function highlightNav (clickedNav){
            homeLink.style.color = "#545454";
            photosLink.style.color = "#545454";
            contactLink.style.color = "#545454";
            clickedNav.style.color = "#ec9c6a";
            // console.log(clickedNav);
        }
 
    // 4. addEventListner
        homeLink.addEventListener("click", function(){
            highlightNav(homeLink);
        });

        photosLink.addEventListener("click", function(){
            highlightNav(photosLink);
        });

        contactLink.addEventListener("click", function(){
            highlightNav(contactLink);
        });

// ------------------------------------------------------------------- //
// -------------- N A V  H I G H L I G H T : S C R O L L ------------- //
// ------------------------------------------------------------------- //
    // 1. Grab all the section elements : home, photos, contact
        const sections = document.querySelectorAll("section");

    // 2. Configure the invisible "trigger zone" in the viewport
        const options = {
        root: null, // the rowser viewport
        rootMargin: "-40% 0px -50% 0px" // set trigger zone
        };

    // 3. Create the observer
        const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // if a section enters the trigger zone
            if (entry.isIntersecting) { 
            const sectionId = entry.target.getAttribute("id");

            // map the visible section's ID to their corresponding nav link
            if (sectionId === "home") {
                highlightNav(homeLink);
            } else if (sectionId === "photos") {
                highlightNav(photosLink);
            } else if (sectionId === "contact") {
                highlightNav(contactLink);
            }
            }
        });
        }, options);

    // 4. Observer to actively watch each of the sections
        sections.forEach(section => observer.observe(section));





// ======================================================================================= //
//                          I D E A  3:  C A R O U S E L  &  L I K E S                     //
// ======================================================================================= //
// Current: images on grid -> carousel images
// Upgrade: add like button for each image
// Additional: add text to each image & slide animation


// --------------------------------------------------------------------------------------- //
//                                      C A R O U S E L                                    //
// --------------------------------------------------------------------------------------- //
    // 1. Select Elements
        const imgPrev = document.getElementById("img-prev");
        const imgCurr = document.getElementById("img-curr");
        const imgNext = document.getElementById("img-next");
        const lftArrow = document.getElementById("lft-arrow");
        const rgtArrow = document.getElementById("rgt-arrow");

    // 2. Create an Image Array
        const images = [
            { src: "images/image1.jpg", subtitle: "Shiru", name: "Orakei Sunset", likes: 0, liked: false },
            { src: "images/image2.jpg", subtitle: "Kong", name: "The Boss", likes: 0, liked: false },
            { src: "images/image3.jpg", subtitle: "Kong", name: "Fluffy", likes: 0, liked: false },
            { src: "images/image4.jpg", subtitle: "Shiru", name: "Oh Happy Shiru", likes: 0, liked: false },
            { src: "images/image5.jpg", subtitle: "Kong", name: "Daycare Day", likes: 0, liked: false },
            { src: "images/image6.jpg", subtitle: "Shiru", name: "Her Zone", likes: 0, liked: false },
        ]

    // 3. Declare currentIndex
        let currentIndex = 0;

    // 4. updateCarousel Function
        function updateCarousel() {
        // console.log("currentIndex:", currentIndex); /////////////////////////////////////////////////////// TEST
        // console.log("liked:", images[currentIndex].liked); //////////////////////////////////////////////// TEST
    
        // prevIndex
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) {
                prevIndex = images.length - 1;
            }
        
        // nextIndex
            let nextIndex = currentIndex + 1;
            if (nextIndex === images.length) {
                nextIndex = 0;
            }
            
        // image update
            imgPrev.src = images[prevIndex].src;
            imgCurr.src = images[currentIndex].src;
            imgNext.src = images[nextIndex].src;
            
        // text update
            document.getElementById("img-subtitle").textContent = images[currentIndex].subtitle;
            document.getElementById("img-name").textContent = images[currentIndex].name;
            
            // heart icon update
            if (images[currentIndex].liked === true) {
                document.getElementById("heart-icon").innerHTML = '<i class="fa-solid fa-heart"></i>';
            } else {
                document.getElementById("heart-icon").innerHTML = '<i class="fa-regular fa-heart"></i>';
            }
        }

    // 5. nextImage & prevImage functions - CALL updateCarousel!
        // nextImage      
        function nextImage() {
            currentIndex++;
            if (currentIndex === images.length){
                currentIndex = 0;
            }
            updateCarousel();
        }

        // prevImage
        function prevImage(){
            currentIndex--;
            if (currentIndex < 0){
                currentIndex = images.length -1;
            }
            updateCarousel();
        }

    // 6. Click function using addEventListener
        lftArrow.addEventListener("click", prevImage);
        rgtArrow.addEventListener("click", nextImage);




// --------------------------------------------------------------------------------------- //
//                             L I K E  B U T T O N  &  C O U N T                          //
// --------------------------------------------------------------------------------------- //
// 1. Add like on/off button to image array (carousel section above)
// 2. Add heart icon to HTML

        function likeImage(){

// 3. Create likeImage function
            if (images[currentIndex].liked === false){
    // like
                images[currentIndex].likes++;
                images[currentIndex].liked = true;
                document.getElementById("heart-icon").innerHTML = '<i class="fa-solid fa-heart"></i>';
                // console.log("liked:", images[currentIndex].name); ////////////////////////////////////////////// TEST
            } else {

    // unlike
                images[currentIndex].likes--;
                images[currentIndex].liked = false;
                document.getElementById("heart-icon").innerHTML = '<i class="fa-regular fa-heart"></i>';
                // console.log("unliked:", images[currentIndex].name); ///////////////////////////////////////////// TEST
            }

// 4. Total likes Count
            let totalLikes = 0;
            for (let i = 0; i < images.length; i++){
                totalLikes += images[i].likes;
            }

            document.getElementById("like-count").textContent = images[currentIndex].likes;
            document.getElementById("total-like-count").textContent = totalLikes;
            // console.log("total likes:", totalLikes); //////////////////////////////////////////////////////////// TEST

            if (totalLikes > 0){
                document.getElementById("total-likes").style.display = "block";
            } else {
                document.getElementById("total-likes").style.display = "none";
            }

// 5. Output liked Images

    // filter liked images
            const likedImages = images.filter(image => image.liked === true);

    // spread operator : shallow copy
            const likedImagesCopy = [...likedImages];

    // map : extract name from liked images
            const likedNames = likedImagesCopy.map(image => image.name);

    // log liked images
            console.log(`Total 🧡 : ${likedImagesCopy.length}`, likedNames);
        }

// 6. Update Heart Icon Status on updateCarousel function






// ======================================================================================= //
//                             I D E A  2 :  P R O M P T   P O P  U P                      //
// ======================================================================================= //
// Create Prompt: "Access Validity Test / Are you an animal-lover?"
// if No, alert prompt "404 : soul not found" 
// if Yes, alert prompt "Welcome 🐾"

// // Create Function
//     function animalLover() {
    
//         // Question
//         const answer = prompt("Access Validity Test: \nAre you an animal-lover?   (Yes / No)");
//         console.log("answer:", answer);

//         // User answered "Yes"
//         if (answer.toLowerCase() === "yes"){
//             console.log("Access Granted ✅");
//             alert("Welcome 🐾");
            
//         // User answered "No"
//         } else if (answer.toLowerCase() === "no"){
//             console.log("Access Denied ❌");
//             alert("404 : soul not found");
//             document.body.innerHTML = "";

//         // User answered different variable
//         } else {
//             console.log("Invalid Answer:", answer);
//             alert("Please answer Yes or No");
//             animalLover();
//             }
//         }

//         // Call function
//         animalLover();