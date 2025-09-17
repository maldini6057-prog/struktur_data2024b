class Bank {
    constructor(nama, saldo) {
        this.nama = nama;
        this.saldo = saldo;
    }
    deposit(jumlah_setor) {
        this.saldo += this.saldo + jumlah.setor;
    }
    tarik(jumlah_tarik) {
        if (jumlah_tarik >= this.saldo) {
            alert("saldo tidak cukup");
        } else {
            this.saldo -= this.saldo - jumlah_tarik;
        }
    }
    ceksaldo() {
        return 'Nama: ${this.nama}\n Saldo anda: Rp.${this.saldo}';
    }
    
}

const mainText = document.getElementById("main-text");

mhs = new Bank("budi", "100000000");
mhs.tarik(5000000);

mainText.innerText = mhs.saldo();