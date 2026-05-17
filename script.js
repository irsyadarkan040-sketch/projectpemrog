document.addEventListener("DOMContentLoaded", function () {
    // Inisialisasi Element DOM
    const formBox = document.querySelector(".form-box");
    const step1 = document.getElementById("step-1");
    const step2 = document.getElementById("step-2");
    const btnNext = document.getElementById("btn-next");
    const btnBack = document.getElementById("btn-back");

    const productInput = document.getElementById("product");
    const qtyInput = document.getElementById("qty");

    const signupForm = document.getElementById("signupForm");
    const resultDiv = document.getElementById("result");

    // 1. Klik NEXT (dari order produk ke data customer)
    btnNext.addEventListener("click", function () {
        // validasi produk
        if (productInput.value.trim() === "") {
            alert("Pilih parfum YSL terlebih dahulu.");
            productInput.focus();
            return;
        }

        // validasi qty
        if (qtyInput.value.trim() === "" || qtyInput.value <= 0) {
            alert("Masukkan jumlah pembelian yang valid.");
            qtyInput.focus();
            return;
        }

        // pindah step
        step1.classList.add("hidden");
        step2.classList.remove("hidden");

        formBox.classList.add("step-2-active");
    });

    // 2. Klik BACK (balik ke order produk)
    btnBack.addEventListener("click", function (e) {
        e.preventDefault();

        step2.classList.add("hidden");
        step1.classList.remove("hidden");

        formBox.classList.remove("step-2-active");

        resultDiv.classList.add("hidden");
    });

    // 3. Submit pembelian (checkout final)
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        // ambil data order
        const product = productInput.value;
        const qty = qtyInput.value;

        // data customer
        const nama = document.getElementById("nama").value;
        const alamat = document.getElementById("alamat").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;

        // hasil checkout
        resultDiv.innerHTML = `
            <h3 style="color: #d4af37; margin-bottom: 10px;">Order Success ✨</h3>
            <p><strong>Product:</strong> YSL ${product}</p>
            <p><strong>Quantity:</strong> ${qty}</p>
            <hr>
            <p><strong>Name:</strong> ${nama}</p>
            <p><strong>Address:</strong> ${alamat}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <br>
            <p style="color:#aaa;">Thank you for shopping at YSL Perfume Store 💛</p>
        `;

        resultDiv.classList.remove("hidden");
    });
});