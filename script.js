const bankAccount = {
  ownerName: "Іван Іванов",
  accountNumber: "UA123456789",
  balance: 1000,

  deposit(amount) {
    this.balance += amount;
    console.log(`Ви поповнили рахунок на ${amount} грн. Баланс: ${this.balance} грн.`);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Недостатньо коштів на рахунку!");
    } else {
      this.balance -= amount;
      console.log(`Ви зняли ${amount} грн. Баланс: ${this.balance} грн.`);
    }
  }
};

// Приклад використання confirm + prompt
if (confirm("Бажаєте поповнити рахунок?")) {
  const sum = Number(prompt("Введіть суму поповнення:"));
  bankAccount.deposit(sum);
} else if (confirm("Бажаєте зняти гроші з рахунку?")) {
  const sum = Number(prompt("Введіть суму зняття:"));
  bankAccount.withdraw(sum);
}


// =======================
// 2. Об'єкт weather
// =======================
const weather = {
  temperature: 0,
  humidity: 50,
  windSpeed: 10,

  isBelowZero() {
    return this.temperature < 0;
  }
};

// Отримуємо температуру з prompt
weather.temperature = Number(prompt("Введіть температуру повітря:"));

if (weather.isBelowZero()) {
  console.log("Температура нижче 0 градусів Цельсія");
} else {
  console.log("Температура вище або рівна 0 градусів Цельсія");
}


// =======================
// 3. Об'єкт user
// =======================
const user = {
  name: "Andriy",
  email: "test@gmail.com",
  password: "12345",

  login(inputEmail, inputPassword) {
    if (inputEmail === this.email && inputPassword === this.password) {
      console.log("Вхід успішний");
    } else {
      console.log("Невірний email або пароль");
    }
  }
};

// Приклад використання
const inputEmail = prompt("Введіть email:");
const inputPassword = prompt("Введіть пароль:");
user.login(inputEmail, inputPassword);


// =======================
// 4. Об'єкт movie
// =======================
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 8.8,

  isHighlyRated() {
    return this.rating > 8;
  }
};

// Вивід властивостей
console.log(`Назва: ${movie.title}`);
console.log(`Режисер: ${movie.director}`);
console.log(`Рік: ${movie.year}`);
console.log(`Рейтинг: ${movie.rating}`);

// Перевірка рейтингу
if (movie.isHighlyRated()) {
  console.log("Фільм має високий рейтинг");
} else {
  console.log("Фільм має середній рейтинг");
}
