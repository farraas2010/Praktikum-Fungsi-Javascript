//SOAL 1: KARTU PERKENALAN

function perkenalan(nama, kelas, hobi) {
  console.log('Nama  : ' + nama);
  console.log('Kelas : ' + kelas);
  console.log('Hobi  : ' + hobi);
}

perkenalan('Farraas', 'X RPL 2', 'Basket');
perkenalan('dzaki', 'X RPL 2', 'Futsal');
perkenalan('yono', 'X RPL 2', 'Game');

//SOAL 2:PERSEGI PANJANG (FUNGSI NON-VOID)

function luasPersegiPanjang(panjang, lebar) {
  return panjang * lebar;
}

function kelilingPersegiPanjang(panjang, lebar) {
  return 2 * (panjang + lebar);
}

let luas = luasPersegiPanjang(10, 4);
let keliling = kelilingPersegiPanjang(10, 4);

console.log('Luas = ' + luas);
console.log('Keliling = ' + keliling);

//SOAL 3:RAPOR MINI (VOID DAN NON-VOID)

function hitungRataRata(n1, n2, n3) {
  return (n1 + n2 + n3) / 3;
}

function tentukanPredikat(rata) {
  if (rata >= 85) {
    return 'A';
  } else if (rata >= 75) {
    return 'B';
  } else if (rata >= 60) {
    return 'C';
  } else {
    return 'D';
  }
}

function cetakRapor(nama, n1, n2, n3) {
  let rata = hitungRataRata(n1, n2, n3);
  let predikat = tentukanPredikat(rata);

  console.log('Nama      : ' + nama);
  console.log('Rata-rata : ' + rata.toFixed(2));
  console.log('Predikat  : ' + predikat);
  console.log('---------------------');
}

cetakRapor('Budi', 80, 85, 82);
cetakRapor('Siti', 90, 88, 95);
cetakRapor('Andi', 60, 65, 70);
