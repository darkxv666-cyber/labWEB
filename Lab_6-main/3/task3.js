let scheduleData = [];
let filteredSchedule = [];

document.addEventListener('DOMContentLoaded', function() {
    loadSchedule();
    setupFilters();
    loadFromCookies();

});

function loadSchedule() {
    function show(data) {
        scheduleData = data.schedule;
        filterSchedule();
    }
    function offline() {
        show(JSON.parse(document.getElementById('offlineSchedule').textContent));
    }
    if (location.protocol === 'file:') return offline();
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'schedule.json', true);
    xhr.responseType = 'json';
    xhr.onload = () => {
        if (xhr.status === 200 && Array.isArray(xhr.response?.schedule)) show(xhr.response);
        else offline();
    };
    xhr.onerror = offline;
    xhr.send();
}

function setupFilters() {
    document.getElementById('searchSubject').addEventListener('input', () => {
        filterSchedule();
        saveFilters();
    });
    document.getElementById('filterDay').addEventListener('change', () => {
        filterSchedule();
        saveFilters();
    });
    document.querySelector('.search-btn').addEventListener('click', () => {
        filterSchedule();
    });
}

function filterSchedule() {
    const searchText = document.getElementById('searchSubject').value.trim().toLowerCase();
    const day = document.getElementById('filterDay').value;
    
    filteredSchedule = scheduleData.filter(item => {
        const matchSearch = !searchText || item.subject.toLowerCase().includes(searchText);
        const matchDay = !day || item.day === day;
        return matchSearch && matchDay;
    });
    
    displaySchedule();
}

function displaySchedule() {
    const scheduleList = document.getElementById('scheduleList');
    scheduleList.innerHTML = '';
    
    if (filteredSchedule.length === 0) {
        scheduleList.innerHTML = '<div style="text-align: center; padding: 20px; color: white;">Нет данных по выбранным фильтрам</div>';
        return;
    }
    
    filteredSchedule.forEach(item => {
        const scheduleItem = document.createElement('div');
        scheduleItem.className = 'schedule-item';
        scheduleItem.innerHTML = `
            <div class="item-main" onclick="toggleDetails(${item.id})">
                <div class="item-left">
                    <div class="item-day">${item.day}</div>
                    <div class="item-date">${item.date}</div>
                </div>
                <div class="item-center">
                    <div class="item-pair">${item.pair ? item.pair + ' пара' : item.time}</div>
                    <div class="item-time">${item.pair ? item.time : 'Начало'}</div>
                </div>
                <div class="item-right">
                    <div class="item-subject">${item.subject}</div>
                    <div class="item-type">${item.type}</div>
                    <div class="item-professor">${item.professor}</div>
                </div>
                <div class="item-week">${item.auditorium} ауд</div>
            </div>
            <div class="item-details" id="details-${item.id}">
                <div class="detail-row"><strong>Предмет:</strong> ${item.subject}</div>
                <div class="detail-row"><strong>Тип:</strong> ${item.type}</div>
                <div class="detail-row"><strong>Преподаватель:</strong> ${item.professor}</div>
                <div class="detail-row"><strong>Аудитория:</strong> ${item.auditorium}</div>
                <div class="detail-row"><strong>Время:</strong> ${item.time}</div>
                <div class="detail-row"><strong>День:</strong> ${item.day}</div>
            </div>
        `;
        if (item.type === 'Консультация') scheduleItem.classList.add('consultation');
        scheduleList.appendChild(scheduleItem);
    });
}

function toggleDetails(itemId) {
    const allDetails = document.querySelectorAll('.item-details');
    allDetails.forEach(detail => {
        if (detail.id !== `details-${itemId}`) {
            detail.classList.remove('active');
        }
    });
    
    const details = document.getElementById(`details-${itemId}`);
    details.classList.toggle('active');
}

function saveFilters() {
    const filters = {
        search: document.getElementById('searchSubject').value,
        day: document.getElementById('filterDay').value
    };
    document.cookie = `winter2027Filters=${encodeURIComponent(JSON.stringify(filters))}; path=/; max-age=31536000`;
}

function loadFromCookies() {
    const cookies = document.cookie.split(';');
    for (let cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'winter2027Filters') {
            try {
                const filters = JSON.parse(decodeURIComponent(value));
                document.getElementById('searchSubject').value = filters.search || '';
                
                const daySelect = document.getElementById('filterDay');
                
                if (filters.day) {
                    daySelect.value = filters.day;
                    daySelect.classList.add('highlighted');
                }
                
                setTimeout(() => {
                    document.querySelectorAll('.highlighted').forEach(el => {
                        el.classList.remove('highlighted');
                    });
                }, 3000);
                
                filterSchedule();
            } catch (e) {
                console.error('Error loading filters from cookies');
            }
            break;
        }
    }
}
