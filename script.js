// Tunggu sampai seluruh konten HTML dimuat
document.addEventListener('DOMContentLoaded', function() {

    // Ambil elemen input dan hasil
    const firstNumberInput = document.getElementById('first-number');
    const secondNumberInput = document.getElementById('second-number');
    const resultValue = document.getElementById('result-value');

    // Ambil tombol operasi
    const addBtn = document.getElementById('add-btn');
    const subtractBtn = document.getElementById('subtract-btn');
    const multiplyBtn = document.getElementById('multiply-btn');
    const divideBtn = document.getElementById('divide-btn');

    // Event ketika tombol tambah diklik
    addBtn.addEventListener('click', function() {
        calculate('add'); // Panggil fungsi hitung dengan operasi 'add'
    });

    // Event ketika tombol kurang diklik
    subtractBtn.addEventListener('click', function() {
        calculate('subtract');
    });

    // Event ketika tombol kali diklik
    multiplyBtn.addEventListener('click', function() {
        calculate('multiply');
    });

    // Event ketika tombol bagi diklik
    divideBtn.addEventListener('click', function() {
        calculate('divide');
    });

    // Fungsi utama untuk melakukan perhitungan
    function calculate(operation) {
        // Ambil nilai dari input dan ubah ke float
        const firstNumber = parseFloat(firstNumberInput.value);
        const secondNumber = parseFloat(secondNumberInput.value);

        // Validasi: Pastikan input adalah angka
        if (isNaN(firstNumber) || isNaN(secondNumber)) {
            resultValue.textContent = 'Input tidak valid. Harap masukkan angka yang benar';
            resultValue.className = 'error';
            return; // Berhenti jika input tidak valid
        }

        // Lakukan perhitungan berdasarkan operasi
        let result;
        switch(operation) {
            case 'add':
                result = firstNumber + secondNumber;
                break;
            case 'subtract':
                result = firstNumber - secondNumber;
                break;
            case 'multiply':
                result = firstNumber * secondNumber;
                break;
            case 'divide':
                // Tangani pembagian dengan 0
                if (secondNumber === 0) {
                    resultValue.textContent = 'Tidak bisa membagi dengan nol.';
                    resultValue.className = 'error';
                    return;
                }
                result = firstNumber / secondNumber;
                break;
            default:
                // Operasi tidak dikenali
                resultValue.textContent = 'Operasi tidak valid.';
                resultValue.className = 'error';
                return;
        }

        // Tampilkan hasil jika sukses
        resultValue.textContent = result;
        resultValue.className = 'success';
    }
});
