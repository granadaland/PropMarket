import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Schema.org JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          "name": "PropMarket Hub",
          "image": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
          "description": "Panduan lengkap dan ulasan mengenai website pemasaran properti terbaik di Indonesia, membantu Anda menemukan rumah impian atau investasi yang tepat.",
          "url": "https://propmarkethub.com"
        })
      }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
          6 Website Pemasaran Properti Terbaik di Indonesia Tahun Ini
        </h1>
        
        <div className="flex items-center gap-4 mb-8 text-sm text-slate-500">
          <span>Oleh Tim PropMarket Hub</span>
          <span>•</span>
          <span>Diperbarui 18 Maret 2026</span>
          <span>•</span>
          <span>Waktu Baca: 5 Menit</span>
        </div>

        <img 
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80" 
          alt="Real Estate Marketing" 
          className="w-full h-[400px] object-cover rounded-2xl mb-12 shadow-md"
          referrerPolicy="no-referrer"
        />

        <div className="prose prose-lg prose-slate max-w-none">
          <p className="lead text-xl text-slate-600 mb-8">
            Dalam era digital yang terus berkembang pesat, industri real estat dan properti telah mengalami transformasi yang signifikan. Pencarian rumah, apartemen, tanah, maupun ruang komersial kini tidak lagi mengandalkan brosur cetak atau kunjungan langsung dari satu lokasi ke lokasi lain. Calon pembeli dan investor kini lebih memilih untuk melakukan riset awal melalui internet. Oleh karena itu, keberadaan website pemasaran properti yang handal, informatif, dan mudah digunakan menjadi sangat krusial.
          </p>

          <p>
            Memilih platform yang tepat untuk memasarkan atau mencari properti adalah langkah pertama yang menentukan kesuksesan transaksi Anda. Sebuah website properti yang baik harus memiliki antarmuka yang ramah pengguna, informasi yang akurat dan detail, foto berkualitas tinggi, serta fitur pencarian yang canggih. Tidak hanya itu, integrasi dengan teknologi terkini seperti tur virtual dan kalkulator KPR juga menjadi nilai tambah yang sangat dicari oleh konsumen modern.
          </p>

          <p>
            Di Indonesia, terdapat berbagai platform dan website developer yang menawarkan layanan pemasaran properti dengan keunggulannya masing-masing. Mulai dari portal properti raksasa yang mengagregasi jutaan listing dari seluruh penjuru negeri, hingga website resmi pengembang yang menawarkan proyek-proyek eksklusif dengan penawaran menarik. Dalam artikel ini, kami telah merangkum dan mengulas enam website pemasaran properti terbaik yang patut Anda pertimbangkan, baik Anda seorang agen, developer, maupun pencari properti.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">1. Grand Duta City Parung</h2>
          <p>
            Bagi Anda yang sedang mencari hunian modern di kawasan selatan Jakarta yang sedang berkembang pesat, website <a href="https://granddutacitysouthofjakarta.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Grand Duta City Parung</a> adalah destinasi digital yang wajib dikunjungi. Grand Duta City Parung menawarkan konsep kota mandiri yang mengintegrasikan area residensial dengan fasilitas komersial, rekreasi, dan ruang terbuka hijau yang luas.
          </p>
          <p>
            Website resmi mereka dirancang dengan sangat profesional, menampilkan visualisasi proyek yang memukau, detail tipe unit yang komprehensif, serta informasi mengenai fasilitas unggulan yang ditawarkan. Navigasi yang intuitif memungkinkan calon pembeli untuk dengan mudah mengeksplorasi masterplan kawasan dan memahami nilai investasi jangka panjang yang ditawarkan oleh proyek prestisius ini.
          </p>
          <div className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">granddutacitysouthofjakarta.com</span>
            </div>
            <iframe src="https://granddutacitysouthofjakarta.com" className="w-full h-[500px] border-0" title="Grand Duta City Parung"></iframe>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">2. Granada Land</h2>
          <p>
            Investasi tanah kavling selalu menjadi primadona bagi para investor properti yang mencari instrumen dengan risiko relatif rendah namun memiliki potensi apresiasi nilai yang stabil. Dalam hal ini, <a href="https://marketinggranadaland.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Granada Land</a> menonjol sebagai salah satu penyedia tanah kavling produktif dan resor terbaik.
          </p>
          <p>
            Melalui website pemasarannya, Granada Land menyajikan informasi yang sangat transparan mengenai legalitas, lokasi strategis, dan potensi pengembangan di masa depan. Pengunjung dapat melihat berbagai pilihan kavling yang tersedia, lengkap dengan dokumentasi foto dan video progres di lapangan. Pendekatan pemasaran yang edukatif di website ini sangat membantu calon investor, terutama mereka yang baru pertama kali terjun ke dunia investasi tanah, untuk membuat keputusan yang tepat dan aman.
          </p>
          <div className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">marketinggranadaland.com</span>
            </div>
            <iframe src="https://marketinggranadaland.com" className="w-full h-[500px] border-0" title="Granada Land"></iframe>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">3. H City Sawangan</h2>
          <p>
            Kawasan Sawangan, Depok, terus menunjukkan tren positif sebagai salah satu area penyangga Jakarta yang paling diminati. Di tengah persaingan yang ketat, <a href="https://hcitysawangan.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">H City Sawangan</a> hadir menawarkan solusi hunian yang menyeimbangkan gaya hidup urban dengan keasrian alam.
          </p>
          <p>
            Website pemasaran H City Sawangan berhasil menangkap esensi dari proyek ini. Dengan desain yang bersih dan modern, pengunjung disuguhkan dengan galeri foto yang memperlihatkan kualitas bangunan, desain arsitektur yang kekinian, serta lingkungan perumahan yang tertata rapi. Fitur simulasi cicilan dan kemudahan untuk menghubungi tim sales secara langsung melalui WhatsApp yang terintegrasi di website menjadikan proses inquiry menjadi sangat mulus dan efisien.
          </p>
          <div className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">hcitysawangan.com</span>
            </div>
            <iframe src="https://hcitysawangan.com" className="w-full h-[500px] border-0" title="H City Sawangan"></iframe>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">4. Rumah123</h2>
          <p>
            Berbicara tentang portal properti di Indonesia, tidak mungkin kita melewatkan <a href="https://rumah123.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Rumah123</a>. Sebagai salah satu pionir dan pemimpin pasar dalam industri proptech (property technology) di tanah air, Rumah123 telah membantu jutaan masyarakat Indonesia menemukan properti idaman mereka.
          </p>
          <p>
            Kekuatan utama dari website ini terletak pada database listing-nya yang sangat masif, mencakup rumah sekunder, apartemen, ruko, hingga proyek-proyek baru dari developer terkemuka. Fitur pencariannya sangat detail, memungkinkan pengguna untuk memfilter berdasarkan lokasi spesifik, rentang harga, jumlah kamar, hingga fasilitas tertentu. Selain itu, Rumah123 juga rutin menyajikan artikel berita, panduan membeli rumah, dan analisis tren pasar properti yang sangat berguna bagi konsumen maupun agen properti.
          </p>
          <div className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">rumah123.com</span>
            </div>
            <iframe src="https://rumah123.com" className="w-full h-[500px] border-0" title="Rumah123"></iframe>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">5. Raywhite</h2>
          <p>
            Dalam industri agen real estat, nama Ray White telah menjadi jaminan mutu dan profesionalisme. Website <a href="https://raywhite.co.id" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Raywhite</a> Indonesia mencerminkan reputasi global yang mereka miliki. Platform ini tidak hanya berfungsi sebagai etalase untuk properti-properti premium yang mereka pasarkan, tetapi juga sebagai pusat informasi bagi jaringan agen mereka yang luas.
          </p>
          <p>
            Bagi calon pembeli atau penyewa, website Ray White menawarkan pengalaman pencarian yang terstruktur dengan baik. Listing properti disajikan dengan standar kualitas yang tinggi, didukung oleh deskripsi yang informatif dan kontak agen yang jelas. Kepercayaan adalah faktor kunci dalam transaksi properti, dan website Ray White berhasil membangun kredibilitas tersebut melalui tampilan yang elegan dan rekam jejak transaksi yang transparan.
          </p>
          <div className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">raywhite.co.id</span>
            </div>
            <iframe src="https://raywhite.co.id" className="w-full h-[500px] border-0" title="Raywhite"></iframe>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">6. Pinhome</h2>
          <p>
            Sebagai pendatang baru yang dengan cepat mendisrupsi pasar, <a href="https://www.pinhome.id" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Pinhome</a> membawa angin segar dalam ekosistem properti di Indonesia. Pinhome memposisikan dirinya tidak hanya sebagai portal pencarian properti, tetapi sebagai platform e-commerce properti end-to-end yang memfasilitasi seluruh proses transaksi, mulai dari pencarian, pendanaan (KPR), hingga layanan jasa rumah tangga.
          </p>
          <p>
            Website dan aplikasi Pinhome dirancang dengan pendekatan mobile-first yang sangat modern dan dinamis. Fitur "Pinvalue" yang memberikan estimasi harga properti berbasis algoritma cerdas sangat membantu pengguna dalam menakar harga pasar. Selain itu, integrasi layanan jasa seperti pembersihan rumah dan perbaikan AC menjadikan Pinhome sebagai platform "one-stop solution" yang sangat relevan dengan kebutuhan gaya hidup masyarakat urban saat ini.
          </p>
          <div className="my-8 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <span className="text-xs text-slate-500 ml-2 font-mono">pinhome.id</span>
            </div>
            <iframe src="https://www.pinhome.id" className="w-full h-[500px] border-0" title="Pinhome"></iframe>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Kesimpulan</h2>
          <p>
            Memasarkan atau mencari properti di era digital membutuhkan strategi dan pemilihan platform yang tepat. Keenam website di atas—Grand Duta City Parung, Granada Land, H City Sawangan, Rumah123, Raywhite, dan Pinhome—menawarkan keunggulan unik yang dapat disesuaikan dengan kebutuhan spesifik Anda. 
          </p>
          <p>
            Bagi developer, memiliki website resmi yang informatif dan menarik secara visual adalah sebuah keharusan untuk membangun brand awareness dan mengonversi pengunjung menjadi pembeli. Sementara itu, bagi agen dan pencari properti, memanfaatkan portal agregator yang memiliki jangkauan luas dan fitur analitik yang kuat akan sangat menghemat waktu dan tenaga. Pada akhirnya, sinergi antara berbagai platform pemasaran digital ini akan menciptakan ekosistem properti yang lebih transparan, efisien, dan menguntungkan bagi semua pihak yang terlibat. Teruslah mengeksplorasi dan manfaatkan teknologi untuk memaksimalkan potensi investasi properti Anda.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
