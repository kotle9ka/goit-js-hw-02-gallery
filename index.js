const sliderInput = document.querySelector('.slider__input');
const sliderImage = document.querySelector('.slider__image');

const onSliderInput = event => {
    const value = event.target.value;
    sliderImage.style.width = `${100 + value * 2}px`;
    sliderImage.style.height = 'auto';
  };
sliderInput.addEventListener('input', _.debounce(onSliderInput, 400));



const box = document.getElementById('box');
box.style.width = '100px';
box.style.height = '100px';
box.style.backgroundColor = 'blue';
box.style.transition = 'all 0.5s ease';

box.addEventListener('click', () => {
  box.style.width = '200px';
  box.style.height = '200px';
  box.style.backgroundColor = 'green';
});  