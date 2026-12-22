document.addEventListener('DOMContentLoaded', () => {
    const descriptions = {
        'Горный Алтай': 'Маршрут на 7 дней: Чуйский тракт, гейзерное озеро, перевал Кату-Ярык и прогулки на катере по Телецкому озеру.',
        'Озеро Байкал': 'Маршрут на 5 дней: остров Ольхон, мыс Хобой, кристально чистый лёд или летние прогулки по Большой Байкальской тропе.',
        'Карелия': 'Маршрут на 4 дня: горный парк Рускеала, водопады Ахвенкоски, Ладожские шхеры и старинные деревни.'
    };

    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    const closeModal = document.getElementById('closeModal');
    const bookModalBtn = document.getElementById('bookModalBtn');
    const detailButtons = document.querySelectorAll('.details-btn');

    // Открытие модального окна по клику на карточку
    detailButtons.forEach(button => {
        button.addEventListener('click', () => {
            const place = button.getAttribute('data-place');
            modalTitle.textContent = place;
            modalText.textContent = descriptions[place] || 'Описание маршрута скоро появится.';
            modal.classList.remove('hidden');
            console.log(`Событие: просмотр направления "${place}"`);
        });
    });

    // Закрытие модального окна
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Переход к форме из модального окна
    bookModalBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        console.log('Событие: клик по кнопке "Хочу поехать"');
    });

    // Обработка отправки формы
    const tourForm = document.getElementById('tourForm');
    const formMessage = document.getElementById('formMessage');

    tourForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value.trim();
        formMessage.textContent = `Спасибо, ${name}! Ваша заявка успешно отправлена.`;
        tourForm.reset();
        console.log('Событие: отправка формы заявки');
    });
});
