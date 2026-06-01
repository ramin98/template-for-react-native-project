# React Native Universal Template

## Структура проекта

```
app/
├── _layout.tsx       ← корень: провайдеры, навигация
├── index.tsx         ← главный экран
├── details.tsx       ← пример второго экрана
└── +not-found.tsx    ← 404

components/
├── Button.tsx        ← кнопка (primary / outline)
├── Input.tsx         ← поле ввода с label и ошибкой
├── Card.tsx          ← карточка
├── Screen.tsx        ← обёртка экрана (SafeArea + scroll)
└── index.ts          ← реэкспорт всех компонентов

scripts/
└── start.js          ← умный запуск (автовыбор режима, зеркала npm)

assets/images/        ← icon.png, splash-icon.png, favicon.png
global.css            ← Tailwind (NativeWind)
.npmrc                ← legacy-peer-deps=true (решает конфликты версий)
```

---

## Терминал — cmd или PowerShell?

Все команды (`npm install`, `npm start`) работают **одинаково** в:
- **cmd.exe** (Командная строка) ✅
- **PowerShell** ✅
- **VS Code Terminal** ✅
- **Git Bash** ✅

**Рекомендация для IT Step и школьных компьютеров** — использовать **cmd**, потому что в PowerShell иногда заблокировано выполнение скриптов групповой политикой.

Открыть cmd:
- Win + R → написать `cmd` → Enter
- Или в папке проекта: кликнуть на адресную строку → написать `cmd` → Enter

---

## Быстрый старт

### Шаг 1 — Установить Node.js

Скачать: https://nodejs.org/ → выбрать **LTS** версию → установить.

При установке на Windows обязательно отметить галочку **"Add to PATH"**.

Проверить в терминале:
```
node -v
```
Должно показать `v18.x.x` или новее.

---

### Шаг 2 — Открыть терминал в папке проекта

Открыть папку проекта → кликнуть на адресную строку проводника → написать `cmd` → Enter.

---

### Шаг 3 — Установить зависимости

```
npm install
```

Ждать завершения (1-3 минуты). Предупреждения `deprecated` — нормально, не мешают.

---

### Шаг 4 — Запустить

```
npm start
```

Скрипт автоматически:
- Проверит npm registry и переключится на зеркало если основной заблокирован
- Выберет режим запуска (tunnel / LAN / web)
- Запустит Expo

---

## Как открыть на устройстве

### Браузер (работает везде, ничего не нужно)
После `npm start` нажать **`w`** в терминале → откроется в браузере.

### Android эмулятор (Android Studio)
Смотри раздел «Настройка Android Studio» ниже.

### Телефон (Expo Go)
1. Установить приложение **Expo Go** на телефон (App Store / Google Play)
2. Телефон и компьютер должны быть в одной Wi-Fi сети
3. Сканировать QR-код из терминала

---

## Настройка Android Studio (эмулятор)

### Установка Android Studio

1. Скачать: https://developer.android.com/studio
2. При установке отметить все галочки (SDK, AVD, Emulator)
3. После установки открыть Android Studio

### Установка SDK

1. Открыть **SDK Manager** (меню More Actions → SDK Manager)
2. Вкладка **SDK Platforms** → поставить галочку **Android 14 (API 34)** → Apply
3. Вкладка **SDK Tools** → убедиться что установлены:
   - Android SDK Build-Tools
   - Android Emulator
   - Android SDK Platform-Tools

### Создание эмулятора (Pixel 7, API 34)

> Важно: выбирать именно **Pixel 7** и именно **API 34**.
> API 35 и выше не поддерживается Expo Go.

1. Открыть **Device Manager** (иконка телефона справа в Android Studio)
2. Нажать **Create Virtual Device**
3. Выбрать **Phone** → выбрать **Pixel 7** → Next
4. В списке образов выбрать вкладку **Recommended**
5. Найти **API 34 (Android 14)** — если нет кнопки Download рядом, значит уже установлен
6. Если есть кнопка **Download** → нажать, дождаться загрузки → Next
7. Нажать **Finish**

### Запуск эмулятора

1. В Device Manager нажать кнопку ▶ (Play) рядом с Pixel 7
2. Дождаться загрузки Android (первый запуск ~2 минуты)
3. В терминале проекта выполнить `npm start`
4. Нажать **`a`** — приложение откроется на эмуляторе

### Переменные окружения (обязательно для эмулятора)

Без этого шага `npm start` не найдёт adb и эмулятор не откроется.
Если запускаешь только в браузере или через Expo Go на телефоне — этот шаг не нужен.

**Как прописать (Windows):**

1. Нажать **Пуск** → в поиске написать **"Переменные среды"** → открыть
2. Нажать кнопку **"Переменные среды"** внизу окна
3. В нижнем блоке **"Системные переменные"** найти **Path** → нажать **Изменить**
4. Нажать **Создать** и добавить две строки (вместо `ИМЯ` — твоё имя пользователя):
```
C:\Users\ИМЯ\AppData\Local\Android\Sdk\platform-tools
C:\Users\ИМЯ\AppData\Local\Android\Sdk\emulator
```
5. Нажать **OK** → **OK** → **OK**
6. Закрыть cmd и открыть заново

**Проверить что всё работает:**
```
adb version
```
Должно показать версию без ошибок. Если видно `adb server version X doesn't match client Y` — значит в системе два конфликтующих adb (см. раздел ниже).

### Важно: один adb в системе

Если установлен отдельный adb (например в `C:\adb\`) — он будет конфликтовать с adb от Android Studio и эмулятор не запустится. Удалить лишний adb или переименовать файл.

Проверить конфликт:
```
adb version
```
Если видно сообщение `adb server version X doesn't match client Y` — значит конфликт. Удалить лишний adb.exe.

---

## Если что-то не работает

### npm install выдаёт ошибки сети

```
npm install --registry https://registry.npmmirror.com
```

Если ошибка про SSL/сертификат:
```
npm config set strict-ssl false
npm install
```

### Expo не видит телефон (школьная / корпоративная сеть)

```
npm run start:tunnel
```

Или открыть в браузере:
```
npm run web
```

### PowerShell пишет "scripts is disabled"

Использовать **cmd** вместо PowerShell. Или выполнить в PowerShell:
```
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## Добавить новый экран

Создать файл в папке `app/` — он автоматически становится маршрутом:

```
app/profile.tsx   →   /profile
app/settings.tsx  →   /settings
```

Пример:
```tsx
import { Text } from 'react-native';
import { Screen } from '@/components';

export default function ProfileScreen() {
  return (
    <Screen>
      <Text className="text-2xl font-bold text-gray-900">Profile</Text>
    </Screen>
  );
}
```

## Использовать компоненты

```tsx
import { Button, Input, Card, Screen } from '@/components';

export default function MyScreen() {
  return (
    <Screen scroll>
      <Card title="Заголовок" description="Описание" />
      <Input label="Email" placeholder="you@example.com" />
      <Button title="Нажми" onPress={() => {}} />
      <Button title="Outline" variant="outline" onPress={() => {}} />
    </Screen>
  );
}
```
