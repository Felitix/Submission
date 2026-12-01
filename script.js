const profileImage = document.getElementById('profileImage');
const imageList = ['images/profile1.jpg', 'images/profile2.jpg'];

let currentImage = 0;

function showImage() {
  profileImage.src = imageList[currentImage];
}

document.getElementById('nextImage').addEventListener('click', function () {
  currentImage = (currentImage + 1) % imageList.length;
  showImage();
});

document.getElementById('previousImage').addEventListener('click', function () {
  currentImage = (currentImage - 1 + imageList.length) % imageList.length;
  showImage();
});
