// import express from "express";
// import fetch from "node-fetch";
// import dotenv from "dotenv";
// import cors from "cors"; // <- импортируем cors

// dotenv.config();

// const app = express();
// const PORT = 5000 || 5000;
// app.use(cors());
// app.use(express.json());

// const WB_HEADERS = {
//     "Content-Type": "application/json",
//     "Authorization": 'eyJhbGciOiJFUzI1NiIsImtpZCI6IjIwMjUwOTA0djEiLCJ0eXAiOiJKV1QifQ.eyJhY2MiOjIsImVudCI6MSwiZXhwIjoxNzg1NTM5MzI3LCJpZCI6IjAxOWMwZTk3LTYxNjQtNzM2MS05OTU2LTRiMjE2MzU2NmRmOSIsImlpZCI6MTk0OTg3MzksIm9pZCI6NjcwMTAxLCJzIjowLCJzaWQiOiI2NjYyZDA3MS04YWY1LTQxMTgtOGM1Yi1hOGFkMzgwZjk3ODEiLCJ0Ijp0cnVlLCJ1aWQiOjE5NDk4NzM5fQ.otB2fHU0If4IBjFXN40IBvxTHZA_EEYlk9kF31gpgMsVANv3xRa4CUqWTAb-AJFZG7UYXJvJCMS5_kM-Zg3c5w', // HeaderApiKey
// };

// app.get("/", (req, res) => {
//     res.send("WB Content Sandbox API ✅");
// });

// app.get("/sandbox/cards/limits", async (req, res) => {
//     try {

//         const r = await fetch(
//             "https://content-api-sandbox.wildberries.ru/content/v2/cards/limits",
//             { headers: WB_HEADERS }
//         );

//         const data = await r.json();

//         if (!r.ok) {
//             return res.status(r.status).json({
//                 error: true,
//                 wbStatus: r.status,
//                 data,
//             });
//         }

//         res.json(data);
//     } catch (e) {
//         res.status(500).json({ error: e.message });
//     }
// });

// app.post("/sandbox/cards/list", async (req, res) => {
//     try {
//         const { cursor = {}, limit = 100, withPhoto = -1 } = req.body;

//         // Тело запроса к Wildberries
//         const body = {
//             settings: {
//                 sort: { ascending: true },
//                 cursor: {
//                     limit,
//                     ...cursor // вставляем updatedAt и nmID если есть
//                 },
//                 filter: { withPhoto },
//             },
//         };

//         const r = await fetch(
//             "https://content-api-sandbox.wildberries.ru/content/v2/get/cards/list",
//             {
//                 method: "POST",
//                 headers: WB_HEADERS,
//                 body: JSON.stringify(body),
//             }
//         );

//         const data = await r.json();

//         if (!r.ok) {
//             return res.status(r.status).json({
//                 error: true,
//                 wbStatus: r.status,
//                 data,
//             });
//         }

//         // Возвращаем список карточек + cursor для следующей страницы
//         res.json({
//             error: false,
//             cards: data.cards || [],
//             cursor: data.cursor || {},
//             total: data.total || 0,
//         });
//     } catch (e) {
//         res.status(500).json({ error: e.message });
//     }
// });


// app.post("/sandbox/cards/barcodes", async (req, res) => {
//     try {
//         const { count } = req.body;

//         const r = await fetch(
//             "https://content-api-sandbox.wildberries.ru/content/v2/barcodes",
//             {
//                 method: "POST",
//                 headers: WB_HEADERS,
//                 body: JSON.stringify({ count }),
//             }
//         );

//         res.json(await r.json());
//     } catch (e) {
//         res.status(500).json({ error: e.message });
//     }
// });

// app.post("/sandbox/cards/upload", async (req, res) => {
//     try {
//         console.log("=== /sandbox/cards/upload ===");
//         console.log("Входящие данные:", JSON.stringify(req.body, null, 2));

//         const r = await fetch(
//             "https://content-api-sandbox.wildberries.ru/content/v2/cards/upload",
//             {
//                 method: "POST",
//                 headers: WB_HEADERS,
//                 body: JSON.stringify(req.body),
//             }
//         );

//         const data = await r.json();
//         console.log("Ответ WB Sandbox:", JSON.stringify(data, null, 2));

//         res.json(data);
//     } catch (e) {
//         console.error("Ошибка при загрузке карточки:", e);
//         res.status(500).json({ error: e.message });
//     }
// });


// // GET тестовые заказы
// app.get("/wb-orders", async (req, res) => {
//     try {
//         const response = await fetch(
//             "https://marketplace-api-sandbox.wildberries.ru/api/v1/orders",
//             { headers: { Authorization: `Bearer eyJhbGciOiJFUzI1NiIsImtpZCI6IjIwMjUwOTA0djEiLCJ0eXAiOiJKV1QifQ.eyJhY2MiOjIsImVudCI6MSwiZXhwIjoxNzg1NTM5MzI3LCJpZCI6IjAxOWMwZTk3LTYxNjQtNzM2MS05OTU2LTRiMjE2MzU2NmRmOSIsImlpZCI6MTk0OTg3MzksIm9pZCI6NjcwMTAxLCJzIjowLCJzaWQiOiI2NjYyZDA3MS04YWY1LTQxMTgtOGM1Yi1hOGFkMzgwZjk3ODEiLCJ0Ijp0cnVlLCJ1aWQiOjE5NDk4NzM5fQ.otB2fHU0If4IBjFXN40IBvxTHZA_EEYlk9kF31gpgMsVANv3xRa4CUqWTAb-AJFZG7UYXJvJCMS5_kM-Zg3c5w` } }
//         );
//         const data = await response.json();
//         res.json(data);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// });

// // POST создание заказа
// app.post("/wb/order", async (req, res) => {
//     try {
//         const { orderId, sku, quantity, price, fio, phone } = req.body;
//         console.log("test");
//         const response = await fetch(
//             `https://marketplace-api-sandbox.wildberries.ru/api/v1/orders`,
//             {
//                 method: "POST",
//                 headers: {
//                     Authorization: `Bearer eyJhbGciOiJFUzI1NiIsImtpZCI6IjIwMjUwOTA0djEiLCJ0eXAiOiJKV1QifQ.eyJhY2MiOjIsImVudCI6MSwiZXhwIjoxNzg1NTM5MzI3LCJpZCI6IjAxOWMwZTk3LTYxNjQtNzM2MS05OTU2LTRiMjE2MzU2NmRmOSIsImlpZCI6MTk0OTg3MzksIm9pZCI6NjcwMTAxLCJzIjowLCJzaWQiOiI2NjYyZDA3MS04YWY1LTQxMTgtOGM1Yi1hOGFkMzgwZjk3ODEiLCJ0Ijp0cnVlLCJ1aWQiOjE5NDk4NzM5fQ.otB2fHU0If4IBjFXN40IBvxTHZA_EEYlk9kF31gpgMsVANv3xRa4CUqWTAb-AJFZG7UYXJvJCMS5_kM-Zg3c5w`,
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({ orderId, sku, quantity, price, fio, phone }),
//             }
//         );

//         const data = await response.json();
//         res.json(data);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// });

// // GET статус заказа
// app.get("/wb/order/:orderId", async (req, res) => {
//     try {
//         const { orderId } = req.params;

//         const response = await fetch(
//             `https://marketplace-api-sandbox.wildberries.ru/api/v1/orders/${orderId}`,
//             { headers: { Authorization: `Bearer eyJhbGciOiJFUzI1NiIsImtpZCI6IjIwMjUwOTA0djEiLCJ0eXAiOiJKV1QifQ.eyJhY2MiOjIsImVudCI6MSwiZXhwIjoxNzg1NTM5MzI3LCJpZCI6IjAxOWMwZTk3LTYxNjQtNzM2MS05OTU2LTRiMjE2MzU2NmRmOSIsImlpZCI6MTk0OTg3MzksIm9pZCI6NjcwMTAxLCJzIjowLCJzaWQiOiI2NjYyZDA3MS04YWY1LTQxMTgtOGM1Yi1hOGFkMzgwZjk3ODEiLCJ0Ijp0cnVlLCJ1aWQiOjE5NDk4NzM5fQ.otB2fHU0If4IBjFXN40IBvxTHZA_EEYlk9kF31gpgMsVANv3xRa4CUqWTAb-AJFZG7UYXJvJCMS5_kM-Zg3c5w` } }
//         );

//         const data = await response.json();
//         res.json(data);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: err.message });
//     }
// });

// app.listen(5000, () => {
//     console.log(`Server started on http://localhost:${PORT}`);
// });



const express = require("express");
const path = require("path");
const fs = require("fs");
const { exec } = require("child_process");
const { SerialPort } = require("serialport");
const { parse } = require("svgson"); // npm i svgson

const app = express();
const PORT = 6000;

// -------------------------
// Настройки
// -------------------------
const PLOTTER_PORT = "COM3";      // COM-порт плоттера
const BAUD_RATE = 9600;           // скорость порта
const FILE_PATH = path.join(__dirname, "plot_files", "my_file.eps"); // исходный EPS
const TEMP_SVG = path.join(__dirname, "plot_files", "temp_file.svg"); // временный SVG

// -------------------------
// Подключение к плоттеру
// -------------------------
const port = new SerialPort({
    path: PLOTTER_PORT,
    baudRate: BAUD_RATE,
});

port.on("open", () => console.log("Порт плоттера открыт!"));
port.on("error", err => console.error("Ошибка порта:", err.message));

// -------------------------
// Функция конвертации EPS -> SVG через Inkscape CLI
// -------------------------
function convertEpsToSvg(epsPath, svgPath) {
    return new Promise((resolve, reject) => {
        exec(`inkscape "${epsPath}" --export-type=svg --export-filename="${svgPath}"`, (err) => {
            if (err) reject(err);
            else resolve(svgPath);
        });
    });
}

// -------------------------
// Парсер SVG в простые линии (только <line> и <path> с прямыми сегментами)
// -------------------------
async function parseSvg(svgPath) {
    const data = fs.readFileSync(svgPath, "utf-8");
    const json = await parse(data);

    let commands = [];

    function traverse(node) {
        if (node.name === "line") {
            const x1 = parseFloat(node.attributes.x1);
            const y1 = parseFloat(node.attributes.y1);
            const x2 = parseFloat(node.attributes.x2);
            const y2 = parseFloat(node.attributes.y2);

            commands.push(`G0 X${x1} Y${y1}`); // перемещение без резки
            commands.push(`G1 X${x2} Y${y2}`); // резка
        }
        if (node.children) node.children.forEach(traverse);
    }

    traverse(json);
    return commands;
}

// -------------------------
// Отправка команд на плоттер
// -------------------------
function sendCommands(commands) {
    let index = 0;

    function sendNext() {
        if (index >= commands.length) {
            console.log("Резка завершена!");
            return;
        }

        const cmd = commands[index].trim();
        if (cmd) {
            port.write(cmd + "\n", err => {
                if (err) console.error("Ошибка отправки команды:", err.message);
                setTimeout(() => {
                    index++;
                    sendNext();
                }, 10); // пауза между командами
            });
        } else {
            index++;
            sendNext();
        }
    }

    sendNext();
}

// -------------------------
// Маршрут для запуска резки
// -------------------------
app.get("/cut", async (req, res) => {
    try {
        console.log("Начинаем конвертацию EPS -> SVG...");
        await convertEpsToSvg(FILE_PATH, TEMP_SVG);
        console.log("Конвертация завершена. Парсим SVG...");

        const commands = await parseSvg(TEMP_SVG);
        console.log(`Команд для резки: ${commands.length}`);

        sendCommands(commands);

        res.send("Резка файла запущена!");
    } catch (err) {
        console.error(err);
        res.status(500).send("Ошибка при резке файла.");
    }
});

app.listen(PORT, () => console.log(`Сервер запущен на http://localhost:${PORT}`));
