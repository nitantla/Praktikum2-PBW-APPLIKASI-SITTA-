var app = new Vue({
  el: '#app',
  data: {
    bahanAjar: [],
    showForm: false,
    showEditForm: false,
    editIndex: -1,
    filterUpbjj: '',
    filterKategori: '',
    filterStok: 'semua',
    sortBy: 'judul',
    formBaru: {
      kode: '',
      judul: '',
      kategori: '',
      upbjj: '',
      lokasiRak: '',
      qty: 0,
      safety: 0,
      harga: 0,
      catatanHTML: ''
    },
    editForm: {
      kode: '',
      judul: '',
      kategori: '',
      upbjj: '',
      lokasiRak: '',
      qty: 0,
      safety: 0,
      harga: 0,
      catatanHTML: ''
    }
  },
  computed: {
    upbjjList() {
      return upbjjList;
    },
    kategoriList() {
      if (this.filterUpbjj === '') {
        var kategori = [];
        for (var i = 0; i < this.bahanAjar.length; i++) {
          if (kategori.indexOf(this.bahanAjar[i].kategori) === -1) {
            kategori.push(this.bahanAjar[i].kategori);
          }
        }
        return kategori;
      } else {
        var kategoriFiltered = [];
        for (var j = 0; j < this.bahanAjar.length; j++) {
          if (this.bahanAjar[j].upbjj === this.filterUpbjj) {
            if (kategoriFiltered.indexOf(this.bahanAjar[j].kategori) === -1) {
              kategoriFiltered.push(this.bahanAjar[j].kategori);
            }
          }
        }
        return kategoriFiltered;
      }
    },
    filteredAndSorted() {
      var hasil = [];
      for (var i = 0; i < this.bahanAjar.length; i++) {
        var item = this.bahanAjar[i];
        var cocok = true;
        
        if (this.filterUpbjj !== '' && item.upbjj !== this.filterUpbjj) {
          cocok = false;
        }
        
        if (this.filterKategori !== '' && item.kategori !== this.filterKategori) {
          cocok = false;
        }
        
        if (this.filterStok === 'reorder') {
          if (item.qty >= item.safety && item.qty > 0) {
            cocok = false;
          }
        }
        
        if (cocok) {
          hasil.push(item);
        }
      }
      
      if (this.sortBy === 'judul') {
        hasil.sort(function(a, b) {
          if (a.judul < b.judul) return -1;
          if (a.judul > b.judul) return 1;
          return 0;
        });
      } else if (this.sortBy === 'qty') {
        hasil.sort(function(a, b) {
          return b.qty - a.qty;
        });
      } else if (this.sortBy === 'harga') {
        hasil.sort(function(a, b) {
          return (b.harga || 0) - (a.harga || 0);
        });
      }
      
      return hasil;
    }
  },
  methods: {
    updateKategoriFilter() {
      this.filterKategori = '';
    },
    resetFilter() {
      this.filterUpbjj = '';
      this.filterKategori = '';
      this.filterStok = 'semua';
      this.sortBy = 'judul';
    },
    tambahBahanAjar() {
      var baru = {
        kode: this.formBaru.kode,
        judul: this.formBaru.judul,
        kategori: this.formBaru.kategori,
        upbjj: this.formBaru.upbjj,
        lokasiRak: this.formBaru.lokasiRak,
        qty: this.formBaru.qty,
        safety: this.formBaru.safety,
        harga: this.formBaru.harga,
        catatanHTML: this.formBaru.catatanHTML,
        cover: 'assets/default-book.jpeg'
      };
      this.bahanAjar.push(baru);
      dataBahanAjar.push(baru);
      this.resetForm();
      alert('Bahan ajar berhasil ditambahkan');
    },
    resetForm() {
      this.formBaru = {
        kode: '',
        judul: '',
        kategori: '',
        upbjj: '',
        lokasiRak: '',
        qty: 0,
        safety: 0,
        harga: 0,
        catatanHTML: ''
      };
      this.showForm = false;
    },
    editItem(index) {
      var item = this.filteredAndSorted[index];
      var realIndex = this.bahanAjar.indexOf(item);
      this.editIndex = realIndex;
      this.editForm = {
        kode: item.kode,
        judul: item.judul,
        kategori: item.kategori,
        upbjj: item.upbjj,
        lokasiRak: item.lokasiRak,
        qty: item.qty,
        safety: item.safety,
        harga: item.harga || 0,
        catatanHTML: item.catatanHTML
      };
      this.showEditForm = true;
    },
    simpanEdit() {
      this.bahanAjar[this.editIndex].kode = this.editForm.kode;
      this.bahanAjar[this.editIndex].judul = this.editForm.judul;
      this.bahanAjar[this.editIndex].kategori = this.editForm.kategori;
      this.bahanAjar[this.editIndex].upbjj = this.editForm.upbjj;
      this.bahanAjar[this.editIndex].lokasiRak = this.editForm.lokasiRak;
      this.bahanAjar[this.editIndex].qty = this.editForm.qty;
      this.bahanAjar[this.editIndex].safety = this.editForm.safety;
      this.bahanAjar[this.editIndex].harga = this.editForm.harga;
      this.bahanAjar[this.editIndex].catatanHTML = this.editForm.catatanHTML;
      
      var item = this.bahanAjar[this.editIndex];
      for (var i = 0; i < dataBahanAjar.length; i++) {
        if (dataBahanAjar[i].kode === item.kode && dataBahanAjar[i].upbjj === item.upbjj) {
          dataBahanAjar[i].kode = item.kode;
          dataBahanAjar[i].judul = item.judul;
          dataBahanAjar[i].kategori = item.kategori;
          dataBahanAjar[i].upbjj = item.upbjj;
          dataBahanAjar[i].lokasiRak = item.lokasiRak;
          dataBahanAjar[i].qty = item.qty;
          dataBahanAjar[i].safety = item.safety;
          dataBahanAjar[i].harga = item.harga;
          dataBahanAjar[i].catatanHTML = item.catatanHTML;
          break;
        }
      }
      
      this.batalEdit();
      alert('Data berhasil diupdate');
    },
    batalEdit() {
      this.showEditForm = false;
      this.editIndex = -1;
    }
  },
  watch: {
    filterUpbjj: function() {
      if (this.filterUpbjj === '') {
        this.filterKategori = '';
      }
    },
    formBaru: {
      handler: function() {
        if (this.formBaru.qty < 0) {
          this.formBaru.qty = 0;
        }
        if (this.formBaru.safety < 0) {
          this.formBaru.safety = 0;
        }
        if (this.formBaru.harga < 0) {
          this.formBaru.harga = 0;
        }
      },
      deep: true
    }
  },
  mounted() {
    this.bahanAjar = dataBahanAjar.slice();
  }
});

