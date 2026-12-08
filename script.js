
// ==================================================
// 1. КЫРГЫЗСТАНДЫН 7 ОБЛУСУ ЖАНА РАЙОНДОРУ
// ==================================================

const regions = {
    "Баткен": {
        "Баткен": [40.062, 70.819],
        "Кызыл-Кыя": [40.256, 72.127],
        "Сүлүктү": [39.936, 69.567],
        "Кадамжай": [40.125, 71.733],
        "Лейлек": [39.839, 69.527]
    },

    "Жалал-Абад": {
        "Жалал-Абад": [40.933, 73.000],
        "Кара-Көл": [41.628, 72.172],
        "Майлуу-Суу": [41.250, 72.450],
        "Таш-Көмүр": [41.346, 72.218],
        "Базар-Коргон": [41.037, 72.745],
        "Сузак": [40.898, 72.900],
        "Ноокен": [41.050, 72.750],
        "Ала-Бука": [41.410, 71.490],
        "Чаткал": [41.750, 71.970],
        "Тогуз-Торо": [41.350, 74.000]
    },

    "Ысык-Көл": {
        "Каракол": [42.490, 78.393],
        "Балыкчы": [42.460, 76.190],
        "Чолпон-Ата": [42.650, 77.082],
        "Түп": [42.727, 78.365],
        "Жети-Өгүз": [42.125, 78.300],
        "Ак-Суу": [42.500, 78.500],
        "Тоң": [42.150, 76.900],
        "Ысык-Көл": [42.400, 77.200]
    },

    "Нарын": {
        "Нарын": [41.428, 76.000],
        "Ат-Башы": [41.170, 75.800],
        "Кочкор": [42.215, 75.750],
        "Жумгал": [41.950, 74.900],
        "Ак-Талаа": [41.600, 74.100]
    },

    "Ош": {
        "Ош": [40.528, 72.798],
        "Өзгөн": [40.769, 73.300],
        "Кара-Суу": [40.704, 72.880],
        "Ноокат": [40.260, 72.620],
        "Араван": [40.515, 72.500],
        "Алай": [39.900, 73.000],
        "Чоң-Алай": [39.700, 72.000],
        "Кара-Кулжа": [40.640, 73.500]
    },

    "Талас": {
        "Талас": [42.522, 72.242],
        "Бакай-Ата": [42.450, 71.900],
        "Манас": [42.520, 72.100],
        "Кара-Буура": [42.600, 71.500]
    },

    "Чүй": {
        "Бишкек": [42.874, 74.569],
        "Токмок": [42.841, 75.301],
        "Кант": [42.891, 74.850],
        "Кара-Балта": [42.814, 73.848],
        "Сокулук": [42.860, 74.300],
        "Кемин": [42.786, 75.691],
        "Аламүдүн": [42.850, 74.650],
        "Москва": [42.750, 73.950],
        "Жайыл": [42.800, 73.850],
        "Панфилов": [42.830, 73.600],
        "Чүй": [42.930, 74.750]
    }
};


// ==================================================
// 2. АЙЫЛДАР
// ==================================================

const villages = {
    "Баткен": {
        "Баткен": ["Самаркандек", "Ак-Сай", "Кара-Бак"],
        "Кадамжай": ["Үч-Коргон", "Марказ", "Орозбеков"],
        "Лейлек": ["Раззаков", "Кулунду"]
    },

    "Жалал-Абад": {
        "Сузак": ["Көк-Арт", "Барпы", "Кызыл-Туу"],
        "Базар-Коргон": ["Арстанбап", "Могол"],
        "Ноокен": ["Масы", "Шамалды-Сай"]
    },

    "Ысык-Көл": {
        "Түп": ["Түп", "Сары-Тологой", "Тасма"],
        "Жети-Өгүз": ["Кызыл-Суу", "Саруу", "Дархан"],
        "Ак-Суу": ["Теплоключенка", "Ак-Булуң"]
    },

    "Нарын": {
        "Ат-Башы": ["Ат-Башы", "Кара-Суу", "Казыбек"],
        "Кочкор": ["Кочкор", "Семиз-Бел"],
        "Жумгал": ["Чаек", "Байзак", "Кызыл-Жылдыз"]
    },

    "Ош": {
        "Кара-Суу": ["Шарк", "Кашкар-Кыштак", "Отуз-Адыр"],
        "Ноокат": ["Көк-Бел", "Кара-Таш", "Бел"],
        "Өзгөн": ["Мырза-Аке", "Куршаб", "Жалпак-Таш"],
        "Араван": ["Араван", "Төө-Моюн"]
    },

    "Талас": {
        "Бакай-Ата": ["Бакай-Ата", "Көк-Ой", "Ак-Дөбө"],
        "Манас": ["Покровка", "Май", "Кайыңды"],
        "Кара-Буура": ["Кызыл-Адыр", "Аманбаев"]
    },

    "Чүй": {
        "Кемин": ["Кемин", "Кызыл-Октябрь", "Боролдой"],
        "Сокулук": ["Сокулук", "Новопавловка"],
        "Аламүдүн": ["Лебединовка", "Арашан"],
        "Москва": ["Беловодское", "Петровка"],
        "Жайыл": ["Кара-Балта", "Сосновка"]
    }
};


// ==================================================
// 3. HTML ЭЛЕМЕНТТЕРИ ЖАНА ӨЗГӨРМӨЛӨР
// ==================================================

const regionsBox = document.getElementById("regions");
const districtsBox = document.getElementById("districts");
const villagesBox = document.getElementById("villages");

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const searchMessage = document.getElementById("searchMessage");

let hourlyChart = null;

let dailyWeatherData = null;
let hourlyWeatherData = null;

let selectedRegion = "";
let selectedDistrict = "";


// ==================================================
// 4. ЖАРДАМЧЫ ФУНКЦИЯЛАР
// ==================================================

function setStatus(message) {
    const status = document.getElementById("status");
    if (status) status.textContent = message;
}

function showMessage(message) {
    if (searchMessage) {
        searchMessage.textContent = message;
    }
}

function createButton(name, parent, callback) {
    if (!parent) return;

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = name;

    button.addEventListener("click", callback);

    parent.appendChild(button);

    return button;
}


// ==================================================
// 5. ОБЛУСТАРДЫ ЧЫГАРУУ
// ==================================================

function renderRegions() {
    if (!regionsBox) return;

    regionsBox.innerHTML = "";

    Object.keys(regions).forEach(region => {
        const button = createButton(region, regionsBox, () => {
            selectedRegion = region;
            selectedDistrict = "";

            document.querySelectorAll("#regions button").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            showDistricts(region);

            if (villagesBox) {
                villagesBox.innerHTML =
                    '<p class="empty-text">Адегенде район тандаңыз</p>';
            }

            showMessage(region + " облусу тандалды");
            setStatus("Районду тандаңыз");
        });
    });
}


// ==================================================
// 6. РАЙОНДОРДУ ЧЫГАРУУ
// ==================================================

function showDistricts(region) {
    if (!districtsBox) return;

    districtsBox.innerHTML = "";

    const districtList = regions[region];

    if (!districtList) return;

    Object.entries(districtList).forEach(([district, coords]) => {
        const button = createButton(district, districtsBox, () => {
            selectedRegion = region;
            selectedDistrict = district;

            document.querySelectorAll("#districts button").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            if (cityInput) {
                cityInput.value = district;
            }

            showVillages(region, district);

            localStorage.setItem("lastCity", district);

            showMessage("");

            getWeather(coords[0], coords[1], district);
        });
    });
}


// ==================================================
// 7. АЙЫЛДАРДЫ ЧЫГАРУУ
// ==================================================

function showVillages(region, district) {
    if (!villagesBox) return;

    villagesBox.innerHTML = "";

    const villageList = villages[region]?.[district] || [];

    if (villageList.length === 0) {
        villagesBox.innerHTML =
            '<p class="empty-text">Бул районго айылдар азырынча кошула элек.</p>';
        return;
    }

    villageList.forEach(village => {
        createButton(village, villagesBox, () => {
            if (cityInput) cityInput.value = village;
            searchVillage(village);
        });
    });
}


// ==================================================
// 8. АЙЫЛДЫ ИЗДӨӨ
// ==================================================

async function searchVillage(village) {
    setStatus("Айыл изделүүдө...");

    try {
        const url =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(village) +
            "&count=10&language=ky&format=json&countryCode=KG";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Издөө катасы");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            showMessage("Айыл табылган жок 😕");
            setStatus("Айыл табылган жок");
            return;
        }

        const place = data.results[0];

        localStorage.setItem("lastCity", village);

        showMessage("");

        getWeather(
            place.latitude,
            place.longitude,
            place.name
        );

    } catch (error) {
        console.error(error);
        setStatus("Интернет байланышын текшериңиз");
    }
}


// ==================================================
// 9. АБА ЫРАЙЫНЫН СҮРӨТТӨЛҮШҮ
// ==================================================

function weatherDescription(code) {
    if (code === 0) return "Ачык асман";
    if (code === 1) return "Көбүнчө ачык";
    if (code === 2) return "Ала булут";
    if (code === 3) return "Булуттуу";

    if ([45, 48].includes(code)) return "Туман";

    if (code >= 51 && code <= 57) return "Себелеген жаан";
    if (code >= 61 && code <= 67) return "Жаан";
    if (code >= 71 && code <= 77) return "Кар";
    if (code >= 80 && code <= 82) return "Нөшөрлүү жаан";
    if ([85, 86].includes(code)) return "Кар жаашы";
    if ([95, 96, 99].includes(code)) return "Күн күркүрөө";

    return "Аба ырайы";
}


// ==================================================
// 10. АБА ЫРАЙЫНЫН БЕЛГИЛЕРИ
// ==================================================

function weatherIcon(code) {
    if (code === 0) return "☀️";
    if (code === 1) return "🌤️";
    if (code === 2) return "⛅";
    if (code === 3) return "☁️";

    if ([45, 48].includes(code)) return "🌫️";

    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌧️";
    if ([85, 86].includes(code)) return "🌨️";
    if ([95, 96, 99].includes(code)) return "⛈️";

    return "🌡️";
}


// ==================================================
// 11. ЖААН ЖАНА КАРДЫ ТЕКШЕРҮҮ
// ==================================================

function isRain(code) {
    return (code >= 51 && code <= 67) ||
           (code >= 80 && code <= 82);
}

function isSnow(code) {
    return (code >= 71 && code <= 77) ||
           (code >= 85 && code <= 86);
}


// ==================================================
// 12. АБА ЫРАЙЫНА ЖАРАША ФОНДУ ӨЗГӨРТҮҮ
// ==================================================

function applyWeatherTheme(code) {
    document.body.classList.remove(
        "weather-sunny",
        "weather-partly",
        "weather-cloudy",
        "weather-rainy",
        "weather-snowy",
        "weather-storm"
    );

    if ([0, 1].includes(code)) {
        document.body.classList.add("weather-sunny");
    } else if (code === 2) {
        document.body.classList.add("weather-partly");
    } else if ([3, 45, 48].includes(code)) {
        document.body.classList.add("weather-cloudy");
    } else if (isRain(code)) {
        document.body.classList.add("weather-rainy");
    } else if (isSnow(code)) {
        document.body.classList.add("weather-snowy");
    } else if ([95, 96, 99].includes(code)) {
        document.body.classList.add("weather-storm");
    } else {
        document.body.classList.add("weather-cloudy");
    }

    createWeatherEffects(code);
}


// ==================================================
// 13. КАР, ЖААН, БУЛУТ ЖАНА КҮН АНИМАЦИЯСЫ
// ==================================================

function createWeatherEffects(code) {
    const effects = document.getElementById("weatherEffects");

    if (!effects) return;

    effects.innerHTML = "";

    // Күн ачык
    if ([0, 1].includes(code)) {
        const sun = document.createElement("div");
        sun.className = "sun-decoration";
        sun.textContent = "☀️";
        effects.appendChild(sun);
    }

    // Ала булут же булут
    if ([2, 3, 45, 48].includes(code)) {
        for (let i = 0; i < 3; i++) {
            const cloud = document.createElement("div");
            cloud.className = "cloud-decoration";
            cloud.textContent = "☁️";
            cloud.style.top = (12 + i * 22) + "%";
            cloud.style.animationDelay = (i * 5) + "s";
            effects.appendChild(cloud);
        }
    }

    // Жаан
    if (isRain(code) || [95, 96, 99].includes(code)) {
        for (let i = 0; i < 65; i++) {
            const drop = document.createElement("span");

            drop.className = "particle";
            drop.textContent = "│";
            drop.style.left = Math.random() * 100 + "%";
            drop.style.animationDuration = (0.6 + Math.random()) + "s";
            drop.style.animationDelay = Math.random() * 2 + "s";
            drop.style.fontSize = (12 + Math.random() * 8) + "px";

            effects.appendChild(drop);
        }
    }

    // Кар
    if (isSnow(code)) {
        for (let i = 0; i < 55; i++) {
            const snow = document.createElement("span");

            snow.className = "particle";
            snow.textContent = "❄";
            snow.style.left = Math.random() * 100 + "%";
            snow.style.animationDuration = (5 + Math.random() * 8) + "s";
            snow.style.animationDelay = Math.random() * 5 + "s";
            snow.style.fontSize = (10 + Math.random() * 15) + "px";

            effects.appendChild(snow);
        }
    }

    // Күн күркүрөө
    if ([95, 96, 99].includes(code)) {
        const storm = document.createElement("div");
        storm.className = "sun-decoration";
        storm.textContent = "⛈️";
        effects.appendChild(storm);
    }
}


// ==================================================
// 14. ТЕМПЕРАТУРАГА ЖАНА ЖААН-КАРГА ЖАРАША КЕҢЕШ
// ==================================================

function showAdvice(temp, code) {
    const advice = document.getElementById("advice");

    if (!advice) return;

    let message = "";

    // Температура боюнча кеңеш
    if (temp < -5) {
        message = "🧥 Калың куртка кий, баш кийим унутпа!";
    }

    else if (temp <= 10) {
        message = "🧶 Жылуу кийин";
    }

    else if (temp <= 20) {
        message = "👕 Жеңил куртка жетет";
    }

    else {
        message = "😎 Футболка кийсең болот";
    }

    // Жаан болсо кошумча кеңеш
    if (isRain(code)) {
        message += " ☂️ Кол чатыр ал!";
    }

    // Кар болсо кошумча кеңеш
    if (isSnow(code)) {
        message += " ❄️ Жылуу бут кийим кий";
    }

    advice.textContent = message;
}


// ==================================================
// 15. УЧУРДАГЫ АБА ЫРАЙЫН КӨРСӨТҮҮ
// ==================================================

function showWeather(current, placeName, rainChance) {
    const icon = document.getElementById("weatherIcon");
    const place = document.getElementById("place");
    const temperature = document.getElementById("temperature");
    const description = document.getElementById("description");
    const wind = document.getElementById("wind");
    const humidity = document.getElementById("humidity");
    const rain = document.getElementById("rainChance");
    const summary = document.getElementById("weatherSummary");

    const code = current.weather_code;
    const temp = current.temperature_2m;

    if (icon) icon.textContent = weatherIcon(code);
    if (place) place.textContent = placeName;

    if (temperature) {
        temperature.textContent = Math.round(temp) + "°";
    }

    if (description) {
        description.textContent = weatherDescription(code);
    }

    if (wind) {
        wind.textContent = current.wind_speed_10m + " км/саат";
    }

    if (humidity) {
        humidity.textContent = current.relative_humidity_2m + "%";
    }

    if (rain) {
        rain.textContent =
            rainChance === null || rainChance === undefined
                ? "--%"
                : Math.round(rainChance) + "%";
    }

    if (summary) {
        summary.textContent = weatherDescription(code);
    }

    showAdvice(temp, code);
    applyWeatherTheme(code);
}


// ==================================================
// 16. 24 СААТТЫК ТЕМПЕРАТУРА ГРАФИГИ
// ==================================================

function renderHourlyChart() {
    const canvas = document.getElementById("temperatureChart");

    if (!canvas || !hourlyWeatherData) return;

    if (typeof Chart === "undefined") {
        setStatus("График жүктөлгөн жок. Интернетти текшериңиз.");
        return;
    }

    // Эски графикти өчүрүү
    if (hourlyChart) {
        hourlyChart.destroy();
        hourlyChart = null;
    }

    // Бишкектин жергиликтүү убактысын алуу
    const nowText = new Date().toLocaleString("sv-SE", {
        timeZone: "Asia/Bishkek"
    }).replace(" ", "T").slice(0, 13);

    let startIndex = hourlyWeatherData.time.findIndex(time => {
        return time.slice(0, 13) >= nowText;
    });

    if (startIndex < 0) startIndex = 0;

    const endIndex = Math.min(
        startIndex + 24,
        hourlyWeatherData.time.length
    );

    const times = hourlyWeatherData.time.slice(startIndex, endIndex);

    const temperatures = hourlyWeatherData.temperature_2m.slice(
        startIndex,
        endIndex
    );

    const labels = times.map(time => time.slice(11, 16));

    hourlyChart = new Chart(canvas, {
        type: "line",

        data: {
            labels: labels,

            datasets: [{
                label: "Температура °C",
                data: temperatures,

                borderColor: "#fbbc04",
                backgroundColor: "rgba(251,188,4,0.20)",

                borderWidth: 3,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointBackgroundColor: "#fbbc04",

                fill: true,
                tension: 0.35
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            animation: {
                duration: 1300,
                easing: "easeOutQuart"
            },

            plugins: {
                legend: {
                    display: false
                },

                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return Math.round(context.parsed.y) + "°C";
                        }
                    }
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },

                    ticks: {
                        color: "#9aa0a6",
                        maxTicksLimit: 8,
                        maxRotation: 0
                    },

                    border: {
                        display: false
                    }
                },

                y: {
                    display: false,

                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    }
                }
            }
        },

        plugins: [{
            id: "temperatureNumbers",

            afterDatasetsDraw(chart) {
                const ctx = chart.ctx;
                const points = chart.getDatasetMeta(0).data;

                ctx.save();
                ctx.fillStyle = "#bdc1c6";
                ctx.font = "bold 12px Arial";
                ctx.textAlign = "center";

                points.forEach((point, index) => {
                    if (index % 3 === 0 || index === points.length - 1) {
                        const value = temperatures[index];

                        if (value !== undefined) {
                            ctx.fillText(
                                Math.round(value) + "°",
                                point.x,
                                point.y - 13
                            );
                        }
                    }
                });

                ctx.restore();
            }
        }]
    });
}


// ==================================================
// 17. 8 КҮНДҮК АБА ЫРАЙЫН КӨРСӨТҮҮ
// ==================================================

function renderDailyForecast() {
    const container = document.getElementById("dailyForecast");

    if (!container || !dailyWeatherData) return;

    container.innerHTML = "";

    dailyWeatherData.time.forEach((date, index) => {
        const item = document.createElement("div");

        item.className = "day-item";

        if (index === 0) {
            item.classList.add("today");
        }

        const dayName = index === 0
            ? "Бүгүн"
            : new Date(date + "T12:00:00").toLocaleDateString("ky-KG", {
                weekday: "short"
            });

        const icon = weatherIcon(dailyWeatherData.weather_code[index]);

        const max = Math.round(
            dailyWeatherData.temperature_2m_max[index]
        );

        const min = Math.round(
            dailyWeatherData.temperature_2m_min[index]
        );

        item.innerHTML = `
            <div class="day-name">${dayName}</div>
            <div class="day-icon">${icon}</div>
            <div class="day-max">${max}°</div>
            <div class="day-min">${min}°</div>
        `;

        container.appendChild(item);
    });
}


// ==================================================
// 18. АБА ЫРАЙЫН API'ДАН АЛУУ
// ==================================================

async function getWeather(latitude, longitude, placeName) {
    setStatus("Аба ырайы жүктөлүүдө...");

    try {
        const url =
            "https://api.open-meteo.com/v1/forecast" +
            "?latitude=" + latitude +
            "&longitude=" + longitude +

            "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m" +

            "&hourly=temperature_2m,weather_code,precipitation_probability" +

            "&daily=weather_code,temperature_2m_max,temperature_2m_min" +

            "&forecast_days=8" +
            "&timezone=Asia%2FBishkek";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Аба ырайы алынган жок");
        }

        const data = await response.json();

        if (!data.current || !data.daily || !data.hourly) {
            throw new Error("Маалымат толук эмес");
        }

        dailyWeatherData = data.daily;
        hourlyWeatherData = data.hourly;

        // Азыркы саатка жакын жаан ыктымалдыгын табуу
        const nowText = new Date().toLocaleString("sv-SE", {
            timeZone: "Asia/Bishkek"
        }).replace(" ", "T").slice(0, 13);

        let currentHourIndex = data.hourly.time.findIndex(time => {
            return time.slice(0, 13) >= nowText;
        });

        if (currentHourIndex < 0) currentHourIndex = 0;

        const rainChance =
            data.hourly.precipitation_probability?.[currentHourIndex] ?? null;

        // Учурдагы аба ырайын көрсөтүү
        showWeather(data.current, placeName, rainChance);

        // Графикти жана күндөрдү жаңыртуу
        renderHourlyChart();
        renderDailyForecast();

        localStorage.setItem("lastCity", placeName);

        setStatus("Аба ырайы жаңыртылды ✅");

    } catch (error) {
        console.error(error);

        setStatus(
            "Маалымат алынган жок. Интернет байланышын текшериңиз."
        );
    }
}


// ==================================================
// 19. ШААРДЫ ЖЕ РАЙОНДУ ИЗДӨӨ
// ==================================================

async function searchCity() {
    if (!cityInput) return;

    const name = cityInput.value.trim();

    if (!name) {
        showMessage("Шаардын атын жазыңыз!");
        return;
    }

    showMessage("Изделүүдө...");
    setStatus("Издөө жүрүп жатат...");

    const normalizedName = name.toLowerCase();

    // Облусту издөө
    const foundRegion = Object.keys(regions).find(region => {
        return region.toLowerCase() === normalizedName;
    });

    if (foundRegion) {
        selectedRegion = foundRegion;

        showDistricts(foundRegion);

        if (villagesBox) {
            villagesBox.innerHTML =
                '<p class="empty-text">Район тандаңыз</p>';
        }

        showMessage(foundRegion + " облусу табылды");
        setStatus("Районду тандаңыз");

        return;
    }

    // Районду издөө
    for (const [region, districtList] of Object.entries(regions)) {
        for (const [district, coords] of Object.entries(districtList)) {
            if (district.toLowerCase() === normalizedName) {
                selectedRegion = region;
                selectedDistrict = district;

                showDistricts(region);
                showVillages(region, district);

                showMessage("");

                getWeather(coords[0], coords[1], district);

                return;
            }
        }
    }

    // Башка шаарды Open-Meteo аркылуу издөө
    try {
        const url =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(name) +
            "&count=10&language=ky&format=json&countryCode=KG";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Издөөдө ката кетти");
        }

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            showMessage("Шаар табылган жок 😕");
            setStatus("Башка ат менен издеп көрүңүз");
            return;
        }

        const place = data.results[0];

        showMessage("");

        getWeather(
            place.latitude,
            place.longitude,
            place.name
        );

    } catch (error) {
        console.error(error);

        showMessage("Издөөдө ката кетти");
        setStatus("Интернет байланышын текшериңиз");
    }
}


// ==================================================
// 20. ИЗДӨӨ БАСКЫЧЫ
// ==================================================

if (searchBtn) {
    searchBtn.addEventListener("click", searchCity);
}

if (cityInput) {
    cityInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchCity();
        }
    });
}


// ==================================================
// 21. САЙТТЫ БАШТОО
// ==================================================

function startWeatherApp() {
    renderRegions();

    // Баштапкы аба ырайы — Бишкек
    getWeather(42.8746, 74.5698, "Бишкек");

    const savedCity = localStorage.getItem("lastCity");

    if (savedCity && cityInput) {
        cityInput.value = savedCity;

        // Мурун тандалган шаар Бишкек эмес болсо, аны кайра издөө
        if (savedCity.toLowerCase() !== "бишкек") {
            searchCity();
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startWeatherApp);
} else {
    startWeatherApp();
}
