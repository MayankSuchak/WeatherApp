const weatherCard = document.querySelector('.weather-card');

if(weatherCard){
    weatherCard.addEventListener('mouseover', () => {
        weatherCard.style.transform = 'scale(1.03)';
        weatherCard.style.transition = '0.3s';
    });

    weatherCard.addEventListener('mouseout', () => {
        weatherCard.style.transform = 'scale(1)';
    });
}