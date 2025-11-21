var app = new Vue({
  el: '#app',
  data: {
    noDOPencarian: '',
    hasilTracking: false,
    tidakDitemukan: false,
    trackingData: {},
    formDO: {
      nim: '',
      nama: '',
      ekspedisi: '',
      paket: '',
      tanggalKirim: ''
    },
    paketDetail: null
  },
  computed: {
    paket() {
      return paket;
    },
    nomorDOBaru() {
      var tahun = new Date().getFullYear();
      var maxSeq = 0;
      for (var key in dataTracking) {
        if (key.startsWith('DO' + tahun + '-')) {
          var seq = parseInt(key.split('-')[1]);
          if (seq > maxSeq) {
            maxSeq = seq;
          }
        }
      }
      var seqBaru = maxSeq + 1;
      var seqStr = seqBaru.toString().padStart(3, '0');
      return 'DO' + tahun + '-' + seqStr;
    },
    totalHarga() {
      if (this.paketDetail) {
        return this.paketDetail.harga;
      }
      return 0;
    }
  },
  methods: {
    cariTracking() {
      var noDO = this.noDOPencarian;
      if (dataTracking[noDO]) {
        this.trackingData = dataTracking[noDO];
        this.hasilTracking = true;
        this.tidakDitemukan = false;
      } else {
        this.hasilTracking = false;
        this.tidakDitemukan = true;
      }
    },
    updatePaketDetail() {
      if (this.formDO.paket === '') {
        this.paketDetail = null;
        return;
      }
      for (var i = 0; i < paket.length; i++) {
        if (paket[i].kode === this.formDO.paket) {
          this.paketDetail = paket[i];
          break;
        }
      }
    },
    formatHarga(harga) {
      if (harga === undefined || harga === null) {
        return '0';
      }
      return harga.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    },
    getStatusClass(status) {
      if (status === 'Dikirim') {
        return 'status-terkirim';
      } else if (status === 'Dalam Perjalanan') {
        return 'status-dalam-pengiriman';
      }
      return 'status-diproses';
    },
    tambahDO() {
      if (!this.paketDetail) {
        alert('Pilih paket terlebih dahulu');
        return;
      }
      
      var noDO = this.nomorDOBaru;
      var tanggal = this.formDO.tanggalKirim;
      if (!tanggal) {
        var now = new Date();
        var year = now.getFullYear();
        var month = (now.getMonth() + 1).toString().padStart(2, '0');
        var day = now.getDate().toString().padStart(2, '0');
        tanggal = year + '-' + month + '-' + day;
      }
      
      var doBaru = {
        noDO: noDO,
        nim: this.formDO.nim,
        nama: this.formDO.nama,
        status: 'Diproses',
        ekspedisi: this.formDO.ekspedisi,
        tanggalKirim: tanggal,
        paket: this.formDO.paket,
        total: this.paketDetail.harga,
        perjalanan: [
          {
            waktu: tanggal + ' 08:00:00',
            keterangan: 'Penerimaan di Loket. Pengirim: Universitas Terbuka'
          }
        ]
      };
      
      dataTracking[noDO] = doBaru;
      
      alert('Delivery Order berhasil ditambahkan dengan nomor: ' + noDO);
      this.resetFormDO();
    },
    resetFormDO() {
      this.formDO = {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: ''
      };
      this.paketDetail = null;
    }
  },
  watch: {
    'formDO.paket': function() {
      this.updatePaketDetail();
    },
    'formDO.tanggalKirim': function() {
      if (!this.formDO.tanggalKirim) {
        var now = new Date();
        var year = now.getFullYear();
        var month = (now.getMonth() + 1).toString().padStart(2, '0');
        var day = now.getDate().toString().padStart(2, '0');
        this.formDO.tanggalKirim = year + '-' + month + '-' + day;
      }
    }
  },
  mounted() {
    var now = new Date();
    var year = now.getFullYear();
    var month = (now.getMonth() + 1).toString().padStart(2, '0');
    var day = now.getDate().toString().padStart(2, '0');
    this.formDO.tanggalKirim = year + '-' + month + '-' + day;
  }
});

