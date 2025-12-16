// Подключаем Express
const express = require('express');
const app = express();
const port = 3000;

// Middleware для обработки данных из формы
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Подключаем папку для статических файлов (CSS)
app.use(express.static('public'));

// Маршрут GET / - главная страница с формой
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Calculator</title>
            <link rel="stylesheet" href="/styles.css">
        </head>
        <body>
            <div class="container">
                <h1>BMI Calculator</h1>
                <p class="subtitle">Calculate your Body Mass Index</p>
                
                <form action="/calculate-bmi" method="POST" id="bmiForm">
                    <div class="input-group">
                        <label for="weight">Weight (kg)</label>
                        <input type="number" id="weight" name="weight" 
                               placeholder="Enter your weight" step="0.1" required>
                    </div>
                    
                    <div class="input-group">
                        <label for="height">Height (m)</label>
                        <input type="number" id="height" name="height" 
                               placeholder="Enter your height" step="0.01" required>
                    </div>
                    
                    <button type="submit">Calculate BMI</button>
                </form>
            </div>

            <script>
                // Валидация на стороне клиента
                document.getElementById('bmiForm').addEventListener('submit', function(e) {
                    const weight = parseFloat(document.getElementById('weight').value);
                    const height = parseFloat(document.getElementById('height').value);
                    
                    if (weight <= 0 || height <= 0) {
                        e.preventDefault();
                        alert('Please enter positive numbers for weight and height!');
                        return false;
                    }
                    
                    if (height > 3) {
                        e.preventDefault();
                        alert('Height should be in meters (e.g., 1.75)');
                        return false;
                    }
                });
            </script>
        </body>
        </html>
    `);
});

// Маршрут POST /calculate-bmi - обработка формы и расчет BMI
app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);
    
    // Валидация на стороне сервера
    if (!weight || !height || weight <= 0 || height <= 0) {
        return res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Error - BMI Calculator</title>
                <link rel="stylesheet" href="/styles.css">
            </head>
            <body>
                <div class="container">
                    <div class="result-box error">
                        <h2>❌ Invalid Input</h2>
                        <p>Please enter valid positive numbers for weight and height.</p>
                        <a href="/" class="btn-back">Go Back</a>
                    </div>
                </div>
            </body>
            </html>
        `);
    }
    
    // Расчет BMI
    const bmi = (weight / (height * height)).toFixed(2);
    
    // Определение категории
    let category = '';
    let categoryClass = '';
    let emoji = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'underweight';
        emoji = '😟';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight';
        categoryClass = 'normal';
        emoji = '😊';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight';
        categoryClass = 'overweight';
        emoji = '😐';
    } else {
        category = 'Obese';
        categoryClass = 'obese';
        emoji = '😰';
    }
    
    // Отправка результата
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/styles.css">
        </head>
        <body>
            <div class="container">
                <h1>Your BMI Result</h1>
                
                <div class="result-box ${categoryClass}">
                    <div class="bmi-value">
                        <h2>${bmi}</h2>
                    </div>
                    
                    <div class="category">
                        <h3>${emoji} ${category}</h3>
                    </div>
                    
                    <div class="details">
                        <p><strong>Weight:</strong> ${weight} kg</p>
                        <p><strong>Height:</strong> ${height} m</p>
                    </div>
                </div>
                
                <div class="bmi-scale">
                    <h4>BMI Scale Reference:</h4>
                    <ul>
                        <li class="scale-underweight">Underweight: BMI &lt; 18.5</li>
                        <li class="scale-normal">Normal weight: 18.5 - 24.9</li>
                        <li class="scale-overweight">Overweight: 25 - 29.9</li>
                        <li class="scale-obese">Obese: BMI ≥ 30</li>
                    </ul>
                </div>
                
                <a href="/" class="btn-back">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
});

// Запуск сервера
app.listen(port, () => {
    console.log(`🚀 BMI Calculator server is running on http://localhost:${port}`);
});