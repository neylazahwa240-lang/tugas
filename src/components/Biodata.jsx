function Biodata() {
  return (
    <section className="text-center py-10">
      <h2 className="text-3xl font-bold">Biodata Neyla</h2>
      <p className="mt-2">Kenalan yukk 👋</p>

      <img
        src="/webcam-toy-photo35.jpg"
        alt="Neyla"
        className="mx-auto mt-4 rounded-lg shadow-lg w-60"
      />

      <div className="mt-6 text-left w-fit mx-auto space-y-2">
        <p>Nama: <b>Neyla Rofiana Zahwa</b></p>
        <p>Kelas: XI RPL A</p>
        <p>Sekolah: SMKN 8 MALANG</p>
        <p>Tanggal lahir: 30-12-2008</p>
        <p>Jenis Kelamin: Perempuan</p>
        <p>Hobi: Mendengarkan musik</p>
      </div>

      <button
        onClick={() => alert("yukk kepoin")}
        className="mt-6 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-800"
      >
        Klik Disini
      </button>
    </section>
  );
}

export default Biodata;
