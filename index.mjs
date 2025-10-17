import { Chart, registerables } from "chart.js";
import { createCanvas } from "canvas";
import http from "http";

Chart.register(...registerables);

const server = http.createServer((req, res) => {
    const createChart = (type, labels, label, dataValues, color) => {
        const canvas = createCanvas(400, 200);
        const ctx = canvas.getContext("2d");

        new Chart(ctx, {
            type: type,
            data: {
                labels: labels,
                datasets: [{
                    label: label,
                    data: dataValues,
                    backgroundColor: color,
                    borderColor: color,
                    borderWidth: 2,
                    fill: type === "line" ? false : true,
                }]
            },
            options: {
                responsive: false,
                plugins: {
                    legend: { display: true },
                    tooltip: { enabled: true },
                },
                scales: type === "pie" || type === "radar" ? undefined : {
                    y: { beginAtZero: true }
                }
            }
        });

        return canvas.toBuffer("image/png");
    };
    const barLabels = ["Beras", "Gula", "Minyak", "Tepung", "Kopi"];
    const barValues = [120, 90, 75, 60, 45];
    const barChart = createChart("bar", barLabels, "Jumlah Stok", barValues,
        ["#92caf0", "#cf82ee", "#eb968c", "#86f0b2", "#eeda8a"]
    );

    const lineLabels = ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4"];
    const lineValues = [30, 45, 60, 80];
    const lineChart = createChart("line", lineLabels, "Penjualan Mingguan", lineValues, "#eb968c");

    const pieLabels = ["Makanan", "Minuman", "Bumbu Dapur", "Kebutuhan Rumah"];
    const pieValues = [40, 30, 20, 10];
    const pieChart = createChart("pie", pieLabels, "Produk Terlaris", pieValues,
        ["#1abc9c", "#9b59b6", "#f1c40f", "#e74c3c"]
    );

    const radarLabels = ["Kedisiplinan", "Ketepatan", "Kualitas Kerja", "Kerjasama", "Inisiatif"];
    const radarValues = [85, 78, 92, 88, 80];
    const radarChart = createChart("radar", radarLabels, "Kinerja Karyawan", radarValues, "purple");

    const charts = [
        { title: "Jumlah Stok Barang di Gudang", buffer: barChart },
        { title: "Tren Penjualan Mingguan", buffer: lineChart },
        { title: "Persentase Kategori Produk Terlaris", buffer: pieChart },
        { title: "Evaluasi Kinerja Karyawan", buffer: radarChart },
    ];

    res.setHeader("Content-Type", "text/html");
    res.write("<html><head><title>4 Grafik Data</title></head><body style='font-family:sans-serif;text-align:center;'>");
    res.write("<h1>Analisis Data Manajemen Gudang & Penjualan</h1>");
    charts.forEach((chart) => {
        const base64Image = chart.buffer.toString("base64");
        res.write(`<h3>${chart.title}</h3><img src="data:image/png;base64,${base64Image}" /><br/><br/>`);
    });
    res.end("</body></html>");
});

server.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});