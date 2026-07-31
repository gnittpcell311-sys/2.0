// Function to switch between scenes with smooth animation and dynamic backgrounds
function nextScene(sceneNumber) {
  const currentActive = document.querySelector('.scene.active');
  const nextTarget = document.getElementById(`scene${sceneNumber}`);
  const bgLayer = document.getElementById('bgLayer');

  if (currentActive) {
    currentActive.style.opacity = '0';
    currentActive.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
      currentActive.classList.remove('active');
      currentActive.style.transform = 'translateY(20px)';
      
      if (nextTarget) {
        nextTarget.classList.add('active');
        // Trigger reflow for transition animation
        void nextTarget.offsetWidth; 
        nextTarget.style.opacity = '1';
        nextTarget.style.transform = 'translateY(0)';
      }
    }, 800);
  }

  // Dynamic background changes based on scene theme
  switch(sceneNumber) {
    case 12:
      // Glowing lights vibe
      bgLayer.style.background = 'radial-gradient(circle at 50% 50%, #2c1630 0%, #0c0714 100%)';
      break;
    case 13:
      // Tender romantic pink tint
      bgLayer.style.background = 'radial-gradient(circle at 50% 50%, #38121f 0%, #0d060a 100%)';
      break;
    case 14:
      // Soft warm ambient glow
      bgLayer.style.background = 'radial-gradient(circle at 50% 40%, #2a1a24 0%, #080608 100%)';
      break;
    case 15:
      // Sunrise animation gradient
      bgLayer.style.background = 'linear-gradient(to top, #ff7e5f 0%, #feb47b 40%, #2c1630 100%)';
      break;
    default:
      bgLayer.style.background = 'radial-gradient(circle at 50% 30%, #1a1829 0%, #08060c 100%)';
  }
}

// Interactive logic for Scene 11: Holding Hands Button
document.getElementById('holdHandBtn').addEventListener('click', function() {
  this.style.display = 'none';
  const photoFrame = document.getElementById('photoFrame');
  photoFrame.classList.remove('hidden');
});
