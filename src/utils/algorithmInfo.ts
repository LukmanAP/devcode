import type { AlgorithmId } from '../types/algorithm';

export type InfoLanguage = 'id' | 'en';

export interface AlgorithmInfoUseCase {
  title: string;
  description: string;
}

export interface AlgorithmInfoContent {
  title: string;
  badge: string;
  howItWorksTitle: string;
  steps: string[];
  exampleTitle: string;
  exampleLines: string[];
  optionsTitle?: string;
  options?: { name: string; description: string }[];
  useCasesTitle: string;
  useCases: AlgorithmInfoUseCase[];
}

export const ALGORITHM_INFO: Partial<
  Record<AlgorithmId, Record<InfoLanguage, AlgorithmInfoContent>>
> = {
  base64: {
    id: {
      title: 'Mengenal Base64',
      badge: 'Encoding',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'Komputer menyimpan data dalam bentuk byte (8 bit). Protokol teks seperti JSON, URL, atau email hanya aman untuk karakter teks standar.',
        'Base64 mengubah data biner 8-bit menjadi 64 karakter teks aman (A–Z, a–z, 0–9, +, /), di mana setiap karakter mewakili 6 bit (2⁶ = 64).',
        'Setiap 3 byte (24 bit) dipecah menjadi 4 kelompok 6-bit (4 karakter Base64). Karena itu, ukuran hasil Base64 selalu ~33% lebih besar dari data asli.',
        'Jika jumlah byte tidak habis dibagi 3, bit 0 ditambahkan sementara dan di akhir hasil diberi tanda "=" atau "==" (padding) agar panjangnya kelipatan 4.',
      ],
      exampleTitle: 'Contoh Sederhana: "Hi!" → "SGkh"',
      exampleLines: [
        "'H' (72) = 01001000  |  'i' (105) = 01101001  |  '!' (33) = 00100001",
        'Gabung 24 bit → pecah per 6 bit: 010010 | 000110 | 100100 | 100001',
        'Nilai desimal: 18 (S) | 6 (G) | 36 (k) | 33 (h)  →  "SGkh"',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'URL Safe (- and _)',
          description:
            'Mengganti "+" menjadi "-" dan "/" menjadi "_" agar aman dipakai di URL atau JWT.',
        },
        {
          name: 'Padding (==)',
          description:
            'Menyertakan atau menghapus tanda "=" di akhir output (JWT biasanya tanpa padding).',
        },
        {
          name: 'Line Breaks (76 chars)',
          description:
            'Memecah output setiap 76 karakter per baris sesuai standar email/MIME dan sertifikat PEM.',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Mengirim Hasil Enkripsi & Hash di JSON',
          description:
            'Output biner dari AES-GCM atau SHA-256 diubah ke Base64 agar aman disimpan atau dikirim lewat API JSON.',
        },
        {
          title: 'JSON Web Token (JWT)',
          description:
            'Bagian Header, Payload, dan Signature pada JWT memakai Base64URL agar aman dikirim di HTTP Header.',
        },
        {
          title: 'Data URI di HTML / CSS',
          description:
            'Menyisipkan gambar atau ikon kecil langsung di kode (data:image/png;base64,...) tanpa request HTTP tambahan.',
        },
        {
          title: 'HTTP Basic Authentication',
          description:
            'Header "Authorization: Basic <base64(username:password)>" (wajib berjalan di atas HTTPS).',
        },
        {
          title: 'Transfer File Biner via JSON atau Email',
          description:
            'Mengubah file (PDF/gambar) menjadi string teks saat endpoint API hanya menerima payload JSON.',
        },
      ],
    },
    en: {
      title: 'Understanding Base64',
      badge: 'Encoding',
      howItWorksTitle: 'How It Works',
      steps: [
        'Computers store data as 8-bit bytes, while text-based protocols (JSON, URLs, email) are designed for printable text characters.',
        'Base64 maps binary 8-bit data into 64 safe ASCII characters (A–Z, a–z, 0–9, +, /), where each character represents 6 bits (2⁶ = 64).',
        'Every 3 bytes (24 bits) are split into four 6-bit groups (4 Base64 characters), which makes Base64 output ~33% larger than the original data.',
        'If the input byte length is not a multiple of 3, zero bits are padded and "=" or "==" is appended so the output length is a multiple of 4.',
      ],
      exampleTitle: 'Quick Example: "Hi!" → "SGkh"',
      exampleLines: [
        "'H' (72) = 01001000  |  'i' (105) = 01101001  |  '!' (33) = 00100001",
        'Concatenate 24 bits → split into 6-bit chunks: 010010 | 000110 | 100100 | 100001',
        'Decimal values: 18 (S) | 6 (G) | 36 (k) | 33 (h)  →  "SGkh"',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'URL Safe (- and _)',
          description:
            'Replaces "+" with "-" and "/" with "_" so the string is safe inside URLs and JWTs.',
        },
        {
          name: 'Padding (==)',
          description:
            'Includes or strips trailing "=" characters (JWTs typically omit padding).',
        },
        {
          name: 'Line Breaks (76 chars)',
          description:
            'Wraps output every 76 characters per line, following MIME/email and PEM conventions.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Transporting Ciphertext & Digests in JSON',
          description:
            'Raw binary output from AES-GCM or SHA-256 is encoded as Base64 so it can be safely stored or sent in JSON.',
        },
        {
          title: 'JSON Web Tokens (JWT)',
          description:
            'JWT Header, Payload, and Signature segments use Base64URL encoding for safe HTTP Header transport.',
        },
        {
          title: 'Data URIs in HTML / CSS',
          description:
            'Embed small images or icons directly in markup (data:image/png;base64,...) without extra HTTP requests.',
        },
        {
          title: 'HTTP Basic Authentication',
          description:
            'Encodes credentials in "Authorization: Basic <base64(username:password)>" (must be used over HTTPS).',
        },
        {
          title: 'Binary File Payloads in JSON APIs & Email',
          description:
            'Converts binary files (PDFs/images) into text strings when an API only accepts JSON or MIME text.',
        },
      ],
    },
  },
  url: {
    id: {
      title: 'Mengenal URL Encode / Decode',
      badge: 'Percent-Encoding',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'Alamat URL hanya boleh berisi karakter ASCII tertentu yang aman. Karakter khusus seperti spasi, "&", "=", "?", "/", atau huruf non-ASCII (seperti emoji atau huruf beraksen) memiliki arti khusus atau tidak valid di URL.',
        'URL Encoding (disebut juga Percent-Encoding) mengubah karakter tidak aman menjadi byte UTF-8, lalu menulis setiap byte sebagai tanda "%" diikuti 2 digit heksadesimal.',
        'Aplikasi ini menggunakan encodeURIComponent saat encode, dan saat decode otomatis mengubah tanda "+" menjadi spasi sebelum memanggil decodeURIComponent (kompatibel dengan format query form HTML).',
      ],
      exampleTitle: 'Contoh Sederhana: "hello world&a=1" → "hello%20world%26a%3D1"',
      exampleLines: [
        'Spasi (ASCII 32 / 0x20)  →  "%20"',
        "'&'   (ASCII 38 / 0x26)  →  \"%26\"",
        "'='   (ASCII 61 / 0x3D)  →  \"%3D\"",
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Query Parameter pada URL & API',
          description:
            'Mengamankan nilai pencarian atau filter yang mengandung spasi, "&", atau "=" agar tidak memecah struktur query string (?q=hello%20world).',
        },
        {
          title: 'Callback / Redirect URL (OAuth & Login)',
          description:
            'Menyisipkan URL tujuan sebagai parameter di dalam URL lain, misalnya ?redirect=https%3A%2F%2Fapp.com%2Fhome.',
        },
        {
          title: 'Data Form HTML (x-www-form-urlencoded)',
          description:
            'Mengirim data formulir via POST body di mana spasi biasanya di-encode menjadi "+" dan karakter khusus memakai "%XX".',
        },
        {
          title: 'Karakter Unicode & Non-ASCII di Link',
          description:
            'Memastikan path atau parameter yang berisi huruf non-Latin atau emoji tetap valid saat dikirim lewat browser dan server.',
        },
      ],
    },
    en: {
      title: 'Understanding URL Encode / Decode',
      badge: 'Percent-Encoding',
      howItWorksTitle: 'How It Works',
      steps: [
        'URLs only allow a limited set of safe ASCII characters. Reserved characters such as spaces, "&", "=", "?", "/", or non-ASCII characters (like emojis or accented letters) have special meaning or are invalid in raw URLs.',
        'URL Encoding (Percent-Encoding) converts unsafe characters into their UTF-8 bytes and represents each byte as "%" followed by two hexadecimal digits.',
        'This app uses encodeURIComponent for encoding, and replaces "+" with a space before calling decodeURIComponent when decoding (supporting HTML form query strings).',
      ],
      exampleTitle: 'Quick Example: "hello world&a=1" → "hello%20world%26a%3D1"',
      exampleLines: [
        'Space (ASCII 32 / 0x20)  →  "%20"',
        "'&'   (ASCII 38 / 0x26)  →  \"%26\"",
        "'='   (ASCII 61 / 0x3D)  →  \"%3D\"",
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'URL & API Query Parameters',
          description:
            'Safely pass search terms or filters containing spaces, "&", or "=" without breaking the query string (?q=hello%20world).',
        },
        {
          title: 'Callback / Redirect URLs (OAuth & Login)',
          description:
            'Embed a target URL inside another URL parameter, such as ?redirect=https%3A%2F%2Fapp.com%2Fhome.',
        },
        {
          title: 'HTML Form Submissions (x-www-form-urlencoded)',
          description:
            'Encode form payloads in POST bodies where spaces are often represented as "+" and special characters use "%XX".',
        },
        {
          title: 'Unicode & Non-ASCII Characters in Links',
          description:
            'Ensure paths or parameters containing non-Latin scripts or emojis remain valid across browsers and servers.',
        },
      ],
    },
  },
  hex: {
    id: {
      title: 'Mengenal Hex (Hexadecimal)',
      badge: 'Base-16',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'Hexadecimal adalah sistem bilangan berbasis 16 (Base-16) yang menggunakan angka 0–9 dan huruf a–f (atau A–F) untuk mewakili nilai 0 hingga 15.',
        'Setiap 1 byte (8 bit, nilai 0–255) selalu bisa ditulis tepat dengan 2 digit hex (16 × 16 = 256). Misalnya 4 bit pertama menjadi digit pertama, dan 4 bit berikutnya menjadi digit kedua.',
        'Karena 1 byte berubah menjadi 2 karakter teks, panjang string Hex selalu tepat 2 kali lipat dari jumlah byte aslinya.',
        'Saat decode di aplikasi ini, awalan "0x" dan spasi otomatis dibersihkan terlebih dahulu sebelum mengubah setiap pasangan 2 digit hex kembali ke byte UTF-8.',
      ],
      exampleTitle: 'Contoh Sederhana: "Hi!" → "486921"',
      exampleLines: [
        "'H' (desimal 72)   = 0100 1000  →  4 8  →  48",
        "'i' (desimal 105)  = 0110 1001  →  6 9  →  69",
        "'!' (desimal 33)   = 0010 0001  →  2 1  →  21",
        'Hasil gabungan: "486921" (3 byte = 6 karakter hex)',
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Output Hash & Signature Kriptografi',
          description:
            'Digest SHA-256, SHA-512, MD5, dan HMAC paling sering ditampilkan dalam format hex (misalnya 64 karakter hex untuk SHA-256).',
        },
        {
          title: 'Debugging Data Biner & Protokol Jaringan',
          description:
            'Memeriksa isi mentah paket jaringan, header file, atau payload biner secara rapi karena setiap byte selalu terdiri dari 2 karakter.',
        },
        {
          title: 'Kode Warna CSS & Desain UI',
          description:
            'Format warna seperti #2563eb menggunakan 3 byte hex yang masing-masing mewakili komponen Red, Green, dan Blue (RGB).',
        },
        {
          title: 'Identitas Unik (UUID, MAC Address, Memory)',
          description:
            'UUID, alamat MAC perangkat jaringan, dan alamat memori sistem direpresentasikan dalam notasi hexadecimal.',
        },
      ],
    },
    en: {
      title: 'Understanding Hex (Hexadecimal)',
      badge: 'Base-16',
      howItWorksTitle: 'How It Works',
      steps: [
        'Hexadecimal is a base-16 number system using digits 0–9 and letters a–f (or A–F) to represent values from 0 to 15.',
        'Every 1 byte (8 bits, value 0–255) maps cleanly to exactly 2 hex digits (16 × 16 = 256): the upper 4 bits form the first digit and the lower 4 bits form the second.',
        'Because each byte becomes 2 text characters, a Hex string is always exactly twice as long as the raw byte count.',
        'When decoding in this app, any "0x" prefixes and whitespace are automatically stripped before converting each 2-digit hex pair back into UTF-8 bytes.',
      ],
      exampleTitle: 'Quick Example: "Hi!" → "486921"',
      exampleLines: [
        "'H' (decimal 72)   = 0100 1000  →  4 8  →  48",
        "'i' (decimal 105)  = 0110 1001  →  6 9  →  69",
        "'!' (decimal 33)   = 0010 0001  →  2 1  →  21",
        'Combined output: "486921" (3 bytes = 6 hex characters)',
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Displaying Cryptographic Hashes & Signatures',
          description:
            'SHA-256, SHA-512, MD5, and HMAC digests are most commonly represented in hex (e.g., 64 hex chars for SHA-256).',
        },
        {
          title: 'Debugging Binary Data & Network Protocols',
          description:
            'Inspect raw packet bytes, file magic headers, or binary payloads cleanly since every byte aligns to 2 characters.',
        },
        {
          title: 'CSS & UI Color Codes',
          description:
            'Hex colors like #2563eb encode 3 bytes representing Red, Green, and Blue (RGB) intensity values.',
        },
        {
          title: 'System Identifiers (UUID, MAC Address, Memory)',
          description:
            'UUIDs, hardware MAC addresses, and low-level memory addresses are standardly written in hexadecimal.',
        },
      ],
    },
  },
  html: {
    id: {
      title: 'Mengenal HTML Entities',
      badge: 'Escaping',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'HTML menggunakan karakter khusus seperti <, >, &, ", dan \' sebagai penanda tag atau atribut. Jika teks biasa mengandung karakter tersebut, browser bisa salah mengartikannya sebagai kode HTML.',
        'HTML Entity Encoding mengganti karakter khusus tersebut menjadi kode entitas yang dimulai dengan "&" dan diakhiri ";", sehingga browser menampilkannya sebagai teks biasa, bukan tag aktif.',
        'Saat encode, aplikasi ini mengubah 5 karakter utama (&, <, >, ", \') menjadi &amp;, &lt;, &gt;, &quot;, dan &#39;.',
        'Saat decode, aplikasi ini mengembalikan entitas bernama (&amp;, &lt;, &gt;, &quot;, &apos;, &nbsp;) serta entitas numerik desimal (&#65;) dan heksadesimal (&#x41;).',
      ],
      exampleTitle: 'Contoh Sederhana: <b>Hi & "OK"</b>',
      exampleLines: [
        "'<' → &lt;   |   '>' → &gt;   |   '&' → &amp;   |   '\"' → &quot;",
        'Hasil: &lt;b&gt;Hi &amp; &quot;OK&quot;&lt;/b&gt;',
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Mencegah Serangan XSS (Cross-Site Scripting)',
          description:
            'Mengamankan input pengguna (misalnya komentar yang berisi <script>...</script>) agar tidak dieksekusi sebagai JavaScript oleh browser.',
        },
        {
          title: 'Menampilkan Potongan Kode di Halaman Web',
          description:
            'Menampilkan contoh tag HTML atau XML di dokumentasi/blog teknis tanpa dirender menjadi elemen halaman.',
        },
        {
          title: 'Keamanan Atribut HTML & Payload XML',
          description:
            'Memastikan tanda kutip dan "&" di dalam atribut HTML (value="...") atau dokumen XML/RSS tidak merusak struktur markup.',
        },
      ],
    },
    en: {
      title: 'Understanding HTML Entities',
      badge: 'Escaping',
      howItWorksTitle: 'How It Works',
      steps: [
        'HTML reserves characters like <, >, &, ", and \' for tags and attributes. If raw user text contains them, the browser may interpret them as live markup.',
        'HTML Entity Encoding replaces those reserved characters with entity references starting with "&" and ending with ";", so the browser renders them as literal text.',
        'When encoding, this app escapes the 5 core characters (&, <, >, ", \') into &amp;, &lt;, &gt;, &quot;, and &#39;.',
        'When decoding, it restores named entities (&amp;, &lt;, &gt;, &quot;, &apos;, &nbsp;) as well as decimal (&#65;) and hexadecimal (&#x41;) numeric entities.',
      ],
      exampleTitle: 'Quick Example: <b>Hi & "OK"</b>',
      exampleLines: [
        "'<' → &lt;   |   '>' → &gt;   |   '&' → &amp;   |   '\"' → &quot;",
        'Output: &lt;b&gt;Hi &amp; &quot;OK&quot;&lt;/b&gt;',
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Preventing XSS (Cross-Site Scripting)',
          description:
            'Neutralizes untrusted user input (such as <script>...</script> in comments) so the browser renders it safely instead of executing code.',
        },
        {
          title: 'Displaying Code Snippets on Web Pages',
          description:
            'Show raw HTML or XML examples in technical docs and blogs without the browser interpreting them as DOM elements.',
        },
        {
          title: 'Safe HTML Attributes & XML Payloads',
          description:
            'Prevents quotes and "&" inside HTML attributes (value="...") or XML/RSS feeds from breaking markup structure.',
        },
      ],
    },
  },
  binary: {
    id: {
      title: 'Mengenal Binary to Text',
      badge: 'Base-2',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'Biner (Base-2) adalah bahasa paling dasar komputer yang hanya terdiri dari dua angka: 0 dan 1 (masing-masing disebut 1 bit).',
        'Setiap karakter teks diubah terlebih dahulu menjadi byte UTF-8, lalu setiap 1 byte (8 bit) ditulis sebagai deretan 8 angka 0 dan 1 (nilai 00000000 hingga 11111111).',
        'Saat encode, aplikasi ini memisahkan setiap byte dengan spasi agar mudah dibaca. Saat decode, aplikasi menerima kelompok 8-bit (dengan atau tanpa spasi) lalu mengembalikannya menjadi teks UTF-8.',
      ],
      exampleTitle: 'Contoh Sederhana: "Hi!" → "01001000 01101001 00100001"',
      exampleLines: [
        "'H' (desimal 72)   →  01001000",
        "'i' (desimal 105)  →  01101001",
        "'!' (desimal 33)   →  00100001",
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Memahami Representasi Teks & UTF-8 di Level Bit',
          description:
            'Melihat langsung bagaimana huruf ASCII (1 byte) dan karakter/emoji Unicode (multi-byte) disimpan di memori komputer.',
        },
        {
          title: 'Debugging Operasi Bitwise & Bitmask',
          description:
            'Memeriksa flag izin, status register, atau hasil operasi AND / OR / XOR / shift bit secara visual.',
        },
        {
          title: 'Pemrograman Low-Level, IoT & Protokol Jaringan',
          description:
            'Membaca atau menyusun frame data pada mikrokontroler, sensor serial, dan header protokol jaringan tingkat rendah.',
        },
      ],
    },
    en: {
      title: 'Understanding Binary to Text',
      badge: 'Base-2',
      howItWorksTitle: 'How It Works',
      steps: [
        'Binary (base-2) is the lowest-level representation in computing, using only two digits: 0 and 1 (each digit is 1 bit).',
        'Text is first encoded into UTF-8 bytes, and each 1-byte value (8 bits) is written as an 8-digit binary group (from 00000000 to 11111111).',
        'When encoding, this app separates each byte with a space for readability. When decoding, it accepts space-separated or continuous 8-bit groups and converts them back to UTF-8 text.',
      ],
      exampleTitle: 'Quick Example: "Hi!" → "01001000 01101001 00100001"',
      exampleLines: [
        "'H' (decimal 72)   →  01001000",
        "'i' (decimal 105)  →  01101001",
        "'!' (decimal 33)   →  00100001",
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Learning Bit-Level Text & UTF-8 Encoding',
          description:
            'Visualize how single-byte ASCII characters and multi-byte Unicode/emoji characters are stored in memory.',
        },
        {
          title: 'Debugging Bitwise Operations & Bitmasks',
          description:
            'Inspect permission flags, status registers, and bitwise AND / OR / XOR / shift results clearly.',
        },
        {
          title: 'Low-Level, IoT & Network Protocol Work',
          description:
            'Analyze or construct raw bit frames for microcontrollers, serial sensors, and low-level network headers.',
        },
      ],
    },
  },
  'aes-gcm': {
    id: {
      title: 'Mengenal AES-GCM (128 / 192 / 256)',
      badge: 'Authenticated Encryption',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'AES (Advanced Encryption Standard) adalah enkripsi simetris: kunci rahasia yang digunakan untuk mengenkripsi (mengunci) sama dengan kunci untuk mendekripsi (membuka).',
        'Di aplikasi ini, Secret Key (password) di-hash menggunakan SHA-256 lalu dipotong sesuai panjang kunci yang dipilih: 16 byte (AES-128), 24 byte (AES-192), atau 32 byte (AES-256).',
        'GCM (Galois/Counter Mode) menggabungkan enkripsi aliran (CTR) dengan pembuatan Authentication Tag 128-bit. Jika 1 bit saja pada ciphertext, IV, atau AAD berubah, proses decrypt akan otomatis gagal.',
        'IV / Nonce (12 byte dalam Base64) dicampur agar teks yang sama menghasilkan ciphertext berbeda. Jangan pernah menggunakan IV yang sama berulang kali dengan kunci yang sama.',
      ],
      exampleTitle: 'Alur Data AES-GCM',
      exampleLines: [
        'Input: Plaintext + Secret Key (128/192/256-bit) + IV (12-byte) + AAD (opsional)',
        'Output (Encrypt): Base64( Ciphertext || 16-byte Auth Tag )',
        'Output (Decrypt): Verifikasi Auth Tag → jika valid, kembalikan Plaintext UTF-8',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Key Size (128 / 192 / 256)',
          description:
            'Memilih panjang kunci AES. AES-128 & AES-256 berjalan via Web Crypto API; AES-192 memakai implementasi pure TypeScript.',
        },
        {
          name: 'IV / Nonce (12-byte Base64)',
          description:
            'Nilai acak 96-bit (12 byte) yang wajib unik untuk setiap enkripsi dengan kunci yang sama.',
        },
        {
          name: 'AAD (Optional)',
          description:
            'Additional Authenticated Data: metadata yang tidak dienkripsi, namun ikut dilindungi Auth Tag agar tidak bisa dimanipulasi.',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Menyimpan Data Sensitif di Database',
          description:
            'Mengenkripsi API key, token OAuth, atau data pribadi (PII) sebelum disimpan ke database.',
        },
        {
          title: 'Keamanan Komunikasi Jaringan Modern',
          description:
            'AES-GCM adalah standar utama pada TLS 1.3 (HTTPS), QUIC, dan berbagai VPN modern karena cepat dan sudah terautentikasi.',
        },
        {
          title: 'Enkripsi File & Backup Cloud',
          description:
            'Mengenkripsi file di sisi klien (zero-trust) sebelum diunggah ke cloud storage agar penyedia storage tidak bisa membaca isinya.',
        },
        {
          title: 'Pertukaran Payload Antar Service',
          description:
            'Mengirim data rahasia antar backend/microservice sekaligus menjamin payload tidak diubah di tengah jalan.',
        },
      ],
    },
    en: {
      title: 'Understanding AES-GCM (128 / 192 / 256)',
      badge: 'Authenticated Encryption',
      howItWorksTitle: 'How It Works',
      steps: [
        'AES (Advanced Encryption Standard) is symmetric encryption: the exact same secret key is used to both encrypt and decrypt the data.',
        'In this app, your Secret Key (password) is hashed with SHA-256 and sliced to the selected key length: 16 bytes (AES-128), 24 bytes (AES-192), or 32 bytes (AES-256).',
        'GCM (Galois/Counter Mode) combines CTR-mode encryption with a 128-bit Authentication Tag. If even a single bit of the ciphertext, IV, or AAD is altered, decryption fails immediately.',
        'The 12-byte IV / Nonce (in Base64) ensures identical plaintexts produce different ciphertexts. Never reuse the same IV with the same key.',
      ],
      exampleTitle: 'AES-GCM Data Flow',
      exampleLines: [
        'Input: Plaintext + Secret Key (128/192/256-bit) + IV (12-byte) + AAD (optional)',
        'Output (Encrypt): Base64( Ciphertext || 16-byte Auth Tag )',
        'Output (Decrypt): Verify Auth Tag → if valid, return UTF-8 Plaintext',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Key Size (128 / 192 / 256)',
          description:
            'Selects the AES key length. AES-128 & AES-256 run via Web Crypto API; AES-192 uses a pure TypeScript implementation.',
        },
        {
          name: 'IV / Nonce (12-byte Base64)',
          description:
            'A 96-bit (12-byte) random value that must be unique for every encryption under the same key.',
        },
        {
          name: 'AAD (Optional)',
          description:
            'Additional Authenticated Data: metadata left unencrypted, yet protected by the Auth Tag against tampering.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Encrypting Sensitive Database Fields',
          description:
            'Protect API keys, OAuth tokens, or PII before persisting them to a database.',
        },
        {
          title: 'Modern Network & Transport Security',
          description:
            'AES-GCM is a core cipher in TLS 1.3 (HTTPS), QUIC, and modern VPNs due to its speed and built-in authentication.',
        },
        {
          title: 'Client-Side File & Cloud Backup Encryption',
          description:
            'Encrypt files locally (zero-trust) before uploading to cloud storage so the storage provider cannot read them.',
        },
        {
          title: 'Authenticated Service-to-Service Payloads',
          description:
            'Exchange confidential payloads between microservices while automatically detecting any tampering.',
        },
      ],
    },
  },
  'hmac-sha256': {
    id: {
      title: 'Mengenal HMAC (SHA-256)',
      badge: 'Message Authentication',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'HMAC (Hash-based Message Authentication Code) menggabungkan fungsi hash kriptografis (SHA-256) dengan sebuah Secret Key (kunci rahasia).',
        'Berbeda dengan SHA-256 biasa yang bisa dihitung siapa saja, HMAC hanya bisa dibuat dan diverifikasi oleh pihak yang memiliki Secret Key yang sama.',
        'Secara internal, HMAC mencampur kunci dengan padding dalam (ipad) dan luar (opad) lalu melakukan hashing dua lapis: H((K ⊕ opad) || H((K ⊕ ipad) || pesan)). Pola ini mencegah serangan pemanjangan pesan (length-extension attack).',
        'Penting: HMAC tidak menyembunyikan/mengenkripsi isi pesan, melainkan menjamin integritas (tidak diubah) dan keaslian pengirim.',
      ],
      exampleTitle: 'Alur Data HMAC-SHA256',
      exampleLines: [
        'Input: Pesan (Payload) + Secret Key',
        'Proses: SHA256( (Key ⊕ opad) || SHA256( (Key ⊕ ipad) || Pesan ) )',
        'Output: Signature 256-bit (64 karakter Hex atau 44 karakter Base64)',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Secret Key',
          description:
            'Kunci rahasia bersama (shared secret) antara pengirim dan penerima untuk menghitung signature.',
        },
        {
          name: 'Output Format (Hex / Base64)',
          description:
            'Menampilkan signature 32-byte dalam bentuk Hex (64 karakter) atau Base64.',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Verifikasi Webhook (GitHub, Stripe, Payment Gateway)',
          description:
            'Server penerima menghitung ulang HMAC-SHA256 dari body webhook untuk memastikan request benar-benar berasal dari penyedia layanan resmi.',
        },
        {
          title: 'Tanda Tangan Request API',
          description:
            'Menandatangani method, path, timestamp, dan body request API agar tidak bisa dipalsukan atau dimodifikasi di tengah jalan.',
        },
        {
          title: 'Menjaga Integritas Cookie & URL Bertanda Tangan',
          description:
            'Memastikan parameter URL (seperti link download sementara) atau isi cookie tidak diubah secara manual oleh pengguna.',
        },
        {
          title: 'Fondasi JWT (Algoritma HS256)',
          description:
            'Bagian Signature pada JSON Web Token dengan algoritma HS256 pada dasarnya adalah HMAC-SHA256 atas Header dan Payload.',
        },
      ],
    },
    en: {
      title: 'Understanding HMAC (SHA-256)',
      badge: 'Message Authentication',
      howItWorksTitle: 'How It Works',
      steps: [
        'HMAC (Hash-based Message Authentication Code) combines a cryptographic hash function (SHA-256) with a Secret Key.',
        'Unlike plain SHA-256, which anyone can compute, a valid HMAC signature can only be generated and verified by parties who share the Secret Key.',
        'Internally, HMAC mixes the key with inner (ipad) and outer (opad) padding in a two-pass hash: H((K ⊕ opad) || H((K ⊕ ipad) || message)), protecting against length-extension attacks.',
        'Note: HMAC does not encrypt or hide the message; it guarantees data integrity (untampered) and sender authenticity.',
      ],
      exampleTitle: 'HMAC-SHA256 Data Flow',
      exampleLines: [
        'Input: Message (Payload) + Secret Key',
        'Process: SHA256( (Key ⊕ opad) || SHA256( (Key ⊕ ipad) || Message ) )',
        'Output: 256-bit signature (64 Hex chars or 44 Base64 chars)',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Secret Key',
          description:
            'The shared secret key known to both sender and receiver for computing the signature.',
        },
        {
          name: 'Output Format (Hex / Base64)',
          description:
            'Formats the resulting 32-byte signature as lowercase Hex (64 chars) or Base64.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Webhook Verification (GitHub, Stripe, Payment Gateways)',
          description:
            'Receivers recompute the HMAC-SHA256 of the webhook body to verify the request genuinely came from the trusted provider.',
        },
        {
          title: 'API Request Signing',
          description:
            'Sign HTTP method, path, timestamp, and payload so requests cannot be forged or altered in transit.',
        },
        {
          title: 'Tamper-Proof Cookies & Signed URLs',
          description:
            'Ensure query parameters (like temporary download links) or cookie values have not been modified by clients.',
        },
        {
          title: 'Core of JWT (HS256 Algorithm)',
          description:
            'The Signature segment of an HS256 JSON Web Token is computed using HMAC-SHA256 over the Header and Payload.',
        },
      ],
    },
  },
  sha256: {
    id: {
      title: 'Mengenal SHA-256',
      badge: 'One-Way Hash (256-bit)',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'SHA-256 (Secure Hash Algorithm 256-bit) adalah fungsi hash kriptografis satu arah dari keluarga SHA-2. Berapa pun panjang inputnya, outputnya selalu berukuran tetap: 256 bit (32 byte).',
        'Satu arah artinya proses ini tidak bisa dibalik (tidak ada proses decrypt untuk SHA-256).',
        'Memiliki efek avalanche: mengubah 1 huruf atau 1 spasi saja pada input akan menghasilkan digest yang berubah total.',
        'Catatan penting: SHA-256 sangat cepat dihitung, sehingga bagus untuk integritas file dan tanda tangan digital, tetapi untuk menyimpan password pengguna sebaiknya gunakan algoritma khusus password seperti bcrypt atau Argon2.',
      ],
      exampleTitle: 'Contoh Sederhana: "Hi!" (Hex Lowercase)',
      exampleLines: [
        'Input: "Hi!" (3 byte UTF-8)',
        'SHA-256: ca51ce1fb15acc6d69b8a5700256172fcc507e02073e6f19592e341bd6508ab8',
        'Panjang: selalu 32 byte = 64 karakter Hex (atau 44 karakter Base64)',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Hex (Lowercase)',
          description:
            'Menampilkan 32 byte digest sebagai 64 karakter heksadesimal huruf kecil (paling umum dipakai).',
        },
        {
          name: 'Hex (Uppercase)',
          description:
            'Sama seperti hex lowercase, namun menggunakan huruf kapital A–F.',
        },
        {
          name: 'Base64',
          description:
            'Menampilkan 32 byte digest dalam format Base64 yang lebih ringkas (44 karakter).',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Verifikasi Integritas File (Checksum)',
          description:
            'Memastikan file installer, paket software, atau aset yang diunduh tidak rusak atau disusupi malware.',
        },
        {
          title: 'Sertifikat Digital & TLS/HTTPS',
          description:
            'Dipakai dalam pembuatan fingerprint sertifikat SSL/TLS dan tanda tangan digital modern.',
        },
        {
          title: 'Derivasi Kunci & Deduplikasi Data',
          description:
            'Mengubah password menjadi kunci 256-bit (seperti pada AES-256-GCM di aplikasi ini) atau mendeteksi file/konten duplikat secara cepat.',
        },
        {
          title: 'Blockchain & Commit Git (Modern)',
          description:
            'Menjadi tulang punggung hashing blok transaksi pada Bitcoin dan sistem verifikasi integritas data terdistribusi.',
        },
      ],
    },
    en: {
      title: 'Understanding SHA-256',
      badge: 'One-Way Hash (256-bit)',
      howItWorksTitle: 'How It Works',
      steps: [
        'SHA-256 (Secure Hash Algorithm 256-bit) is a one-way cryptographic hash function from the SHA-2 family. Regardless of input size, the output is always fixed at 256 bits (32 bytes).',
        'One-way means it cannot be reversed—there is no "decrypt" operation for SHA-256.',
        'It exhibits the avalanche effect: changing even a single character or space produces a completely different digest.',
        'Important note: SHA-256 is designed to be very fast, which is great for file integrity and signatures, but for user passwords you should use a dedicated password-hashing algorithm like bcrypt or Argon2.',
      ],
      exampleTitle: 'Quick Example: "Hi!" (Hex Lowercase)',
      exampleLines: [
        'Input: "Hi!" (3 UTF-8 bytes)',
        'SHA-256: ca51ce1fb15acc6d69b8a5700256172fcc507e02073e6f19592e341bd6508ab8',
        'Length: always 32 bytes = 64 Hex chars (or 44 Base64 chars)',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Hex (Lowercase)',
          description:
            'Formats the 32-byte digest as 64 lowercase hexadecimal characters (most common).',
        },
        {
          name: 'Hex (Uppercase)',
          description:
            'Same as lowercase hex, using uppercase A–F letters.',
        },
        {
          name: 'Base64',
          description:
            'Encodes the 32-byte digest into a shorter 44-character Base64 string.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'File Integrity Verification (Checksums)',
          description:
            'Verify that downloaded installers, packages, or artifacts have not been corrupted or tampered with.',
        },
        {
          title: 'Digital Certificates & TLS/HTTPS',
          description:
            'Used in SSL/TLS certificate fingerprints and modern digital signature schemes.',
        },
        {
          title: 'Key Derivation & Data Deduplication',
          description:
            'Derives fixed 256-bit keys (as used in AES-256-GCM here) or quickly detects duplicate files/content.',
        },
        {
          title: 'Blockchain & Distributed Integrity',
          description:
            'Forms the core hashing mechanism for Bitcoin blocks and tamper-evident data structures.',
        },
      ],
    },
  },
  sha512: {
    id: {
      title: 'Mengenal SHA-512',
      badge: 'One-Way Hash (512-bit)',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'SHA-512 berasal dari keluarga SHA-2 yang sama dengan SHA-256, namun menghasilkan digest dua kali lebih panjang: 512 bit (64 byte).',
        'Secara internal, SHA-512 memproses blok data 1024-bit menggunakan operasi aritmatika 64-bit (80 ronde), sehingga pada CPU 64-bit modern sering kali bisa sama cepat atau bahkan lebih cepat dari SHA-256 untuk data besar.',
        'Seperti SHA-256, SHA-512 bersifat satu arah (tidak bisa di-decrypt) dan sangat tahan terhadap bentrokan hash (collision resistance).',
      ],
      exampleTitle: 'Contoh Sederhana: "Hi!" (Hex Lowercase)',
      exampleLines: [
        'Input: "Hi!" (3 byte UTF-8)',
        'SHA-512: 9e6ffbc90cbd9f745bda9b5c0451617db9513cb7a19e1e5b25a141e95151571568c951371336cb8bd92957e2684103a4e3bc987fa2c14f5d436037b84ac3b529',
        'Panjang: selalu 64 byte = 128 karakter Hex (atau 88 karakter Base64)',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Hex (Lowercase)',
          description:
            'Menampilkan 64 byte digest sebagai 128 karakter heksadesimal huruf kecil.',
        },
        {
          name: 'Hex (Uppercase)',
          description:
            'Sama seperti hex lowercase, namun menggunakan huruf kapital A–F.',
        },
        {
          name: 'Base64',
          description:
            'Menampilkan 64 byte digest dalam format Base64 (88 karakter).',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Margin Keamanan Ekstra Tinggi',
          description:
            'Dipakai saat sistem membutuhkan resistensi collision 256-bit (setara kekuatan 512-bit digest) untuk keamanan jangka panjang.',
        },
        {
          title: 'Verifikasi Paket OS & Rilis Software Besar',
          description:
            'Banyak distribusi Linux dan repositori paket menyediakan checksum SHA512SUMS untuk memverifikasi file ISO dan binary berukuran besar.',
        },
        {
          title: 'Tanda Tangan Digital & JWT HS512',
          description:
            'Menjadi dasar algoritma HMAC-SHA512 dan JWT HS512 serta skema tanda tangan kriptografis seperti Ed25519.',
        },
      ],
    },
    en: {
      title: 'Understanding SHA-512',
      badge: 'One-Way Hash (512-bit)',
      howItWorksTitle: 'How It Works',
      steps: [
        'SHA-512 belongs to the same SHA-2 family as SHA-256, but produces a digest twice as long: 512 bits (64 bytes).',
        'Internally, SHA-512 operates on 1024-bit blocks using 64-bit word operations (80 rounds), so on modern 64-bit CPUs it is often as fast as or faster than SHA-256 on large inputs.',
        'Like SHA-256, it is strictly one-way (cannot be decrypted) and provides even higher collision resistance.',
      ],
      exampleTitle: 'Quick Example: "Hi!" (Hex Lowercase)',
      exampleLines: [
        'Input: "Hi!" (3 UTF-8 bytes)',
        'SHA-512: 9e6ffbc90cbd9f745bda9b5c0451617db9513cb7a19e1e5b25a141e95151571568c951371336cb8bd92957e2684103a4e3bc987fa2c14f5d436037b84ac3b529',
        'Length: always 64 bytes = 128 Hex chars (or 88 Base64 chars)',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Hex (Lowercase)',
          description:
            'Formats the 64-byte digest as 128 lowercase hexadecimal characters.',
        },
        {
          name: 'Hex (Uppercase)',
          description:
            'Same as lowercase hex, using uppercase A–F letters.',
        },
        {
          name: 'Base64',
          description:
            'Encodes the 64-byte digest into an 88-character Base64 string.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Higher Security Margin',
          description:
            'Used when systems require 256-bit collision resistance (from a 512-bit digest) for long-term cryptographic guarantees.',
        },
        {
          title: 'OS Images & Large Release Checksums',
          description:
            'Linux distributions and package registries commonly publish SHA512SUMS to verify large ISO images and binaries.',
        },
        {
          title: 'Digital Signatures & JWT HS512',
          description:
            'Underpins HMAC-SHA512, JWT HS512, and modern signature schemes such as Ed25519.',
        },
      ],
    },
  },
  md5: {
    id: {
      title: 'Mengenal MD5',
      badge: 'Legacy Hash (128-bit)',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'MD5 (Message-Digest Algorithm 5) adalah fungsi hash satu arah klasik (RFC 1321) yang menghasilkan digest berukuran tetap 128 bit (16 byte).',
        'Secara internal, MD5 memproses data per blok 512-bit melalui 4 putaran operasi bitwise (64 langkah) untuk menghasilkan 4 word 32-bit.',
        'Penting untuk keamanan: MD5 sudah dinyatakan TIDAK AMAN secara kriptografis karena rentan terhadap serangan collision (dua file berbeda bisa menghasilkan hash MD5 yang sama). Jangan gunakan MD5 untuk password, tanda tangan digital, atau verifikasi keamanan—gunakan SHA-256/SHA-512 atau bcrypt/Argon2.',
      ],
      exampleTitle: 'Contoh Sederhana: "Hi!" (Hex Lowercase)',
      exampleLines: [
        'Input: "Hi!" (3 byte UTF-8)',
        'MD5: 5360706c803a759e3a9f2ca54a651950',
        'Panjang: selalu 16 byte = 32 karakter Hex (atau 24 karakter Base64)',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Hex (Lowercase)',
          description:
            'Menampilkan 16 byte digest sebagai 32 karakter heksadesimal huruf kecil.',
        },
        {
          name: 'Hex (Uppercase)',
          description:
            'Sama seperti hex lowercase, namun menggunakan huruf kapital A–F.',
        },
        {
          name: 'Base64',
          description:
            'Menampilkan 16 byte digest dalam format Base64 (24 karakter, misalnya untuk header Content-MD5).',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi (Non-Keamanan)',
      useCases: [
        {
          title: 'Kompatibilitas Sistem Lama & Legacy Checksum',
          description:
            'Memeriksa integritas data pada sistem atau API lama yang masih mewajibkan checksum MD5.',
        },
        {
          title: 'Cache Key & ETag Sederhana',
          description:
            'Membuat kunci cache yang pendek atau ETag HTTP untuk mendeteksi perubahan konten secara cepat (bukan untuk skenario serangan).',
        },
        {
          title: 'Deteksi Kerusakan File Tidak Disengaja',
          description:
            'Mengecek apakah file rusak akibat gangguan jaringan atau penyimpanan (misalnya header Content-MD5 pada object storage).',
        },
      ],
    },
    en: {
      title: 'Understanding MD5',
      badge: 'Legacy Hash (128-bit)',
      howItWorksTitle: 'How It Works',
      steps: [
        'MD5 (Message-Digest Algorithm 5) is a classic one-way hash function (RFC 1321) that produces a fixed 128-bit (16-byte) digest.',
        'Internally, MD5 processes input in 512-bit blocks across 4 rounds of bitwise operations (64 steps) to produce four 32-bit state words.',
        'Security warning: MD5 is cryptographically BROKEN and vulnerable to collision attacks (two different inputs can produce the same MD5 hash). Never use MD5 for passwords, digital signatures, or security verification—use SHA-256/SHA-512 or bcrypt/Argon2 instead.',
      ],
      exampleTitle: 'Quick Example: "Hi!" (Hex Lowercase)',
      exampleLines: [
        'Input: "Hi!" (3 UTF-8 bytes)',
        'MD5: 5360706c803a759e3a9f2ca54a651950',
        'Length: always 16 bytes = 32 Hex chars (or 24 Base64 chars)',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Hex (Lowercase)',
          description:
            'Formats the 16-byte digest as 32 lowercase hexadecimal characters.',
        },
        {
          name: 'Hex (Uppercase)',
          description:
            'Same as lowercase hex, using uppercase A–F letters.',
        },
        {
          name: 'Base64',
          description:
            'Encodes the 16-byte digest as a 24-character Base64 string (often used for Content-MD5 headers).',
        },
      ],
      useCasesTitle: 'Common Uses in App Development (Non-Security)',
      useCases: [
        {
          title: 'Legacy System Compatibility',
          description:
            'Interoperating with older APIs, databases, or tools that still require MD5 checksums.',
        },
        {
          title: 'Cache Keys & Simple ETags',
          description:
            'Generating compact cache keys or HTTP ETags to detect accidental content changes (non-adversarial use).',
        },
        {
          title: 'Accidental Corruption Checks',
          description:
            'Detecting unintentional transfer/storage corruption (e.g., Content-MD5 headers in object storage).',
        },
      ],
    },
  },
  jwt: {
    id: {
      title: 'Mengenal JWT (JSON Web Token)',
      badge: 'Signed Token',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'JWT adalah format token ringkas yang terdiri dari 3 bagian yang dipisahkan oleh titik (.): Header.Payload.Signature.',
        'Header (berisi tipe & algoritma seperti HS256) dan Payload (berisi klaim/data user seperti sub, name, role, exp) di-encode menggunakan Base64URL.',
        'Signature dibuat dengan menandatangani "Header.Payload" memakai Secret Key menggunakan HMAC (HS256/HS384/HS512). Jika ada 1 karakter pada Payload diubah, Signature menjadi tidak valid.',
        'Penting: Header dan Payload JWT TIDAK terenkripsi—siapa pun bisa membacanya tanpa kunci! Jangan pernah menaruh password atau data rahasia sensitif di dalam Payload JWT.',
      ],
      exampleTitle: 'Struktur Token JWT',
      exampleLines: [
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9   ← Header (Base64URL)',
        '.eyJzdWIiOiIxMjM0NTY3ODkwIiwicm9sZSI6ImFkbWluIn0   ← Payload (Base64URL)',
        '.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c   ← Signature (HMAC-SHA256)',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Decode & Verify / Sign',
          description:
            'Decode membaca Header & Payload dan memverifikasi Signature jika Secret Key diisi; Sign membuat token baru dari payload JSON.',
        },
        {
          name: 'Algorithm (HS256 / HS384 / HS512)',
          description:
            'Memilih varian HMAC-SHA untuk menandatangani atau memverifikasi token (256, 384, atau 512 bit).',
        },
        {
          name: 'Secret Key',
          description:
            'Kunci rahasia untuk memverifikasi keaslian token atau menandatangani JWT baru.',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Autentikasi API Stateless (Bearer Token)',
          description:
            'Setelah login, server mengirim JWT ke klien untuk dikirim ulang pada header "Authorization: Bearer <token>".',
        },
        {
          title: 'Single Sign-On (OAuth 2.0 & OpenID Connect)',
          description:
            'ID Token dan Access Token dalam standar OIDC/OAuth modern umumnya menggunakan format JWT.',
        },
        {
          title: 'Otorisasi Antar Microservice',
          description:
            'Service penerima cukup memverifikasi Signature JWT tanpa harus selalu query ke database session.',
        },
      ],
    },
    en: {
      title: 'Understanding JWT (JSON Web Token)',
      badge: 'Signed Token',
      howItWorksTitle: 'How It Works',
      steps: [
        'A JWT is a compact token format made of 3 dot-separated parts: Header.Payload.Signature.',
        'The Header (token type & algorithm like HS256) and Payload (claims such as sub, name, role, exp) are Base64URL-encoded JSON.',
        'The Signature is computed by signing "Header.Payload" with a Secret Key using HMAC (HS256/HS384/HS512). Modifying even 1 character in the Payload invalidates the Signature.',
        'Important: JWT Header and Payload are NOT encrypted—anyone can decode and read them without the key! Never store passwords or sensitive secrets inside a JWT payload.',
      ],
      exampleTitle: 'JWT Token Structure',
      exampleLines: [
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9   ← Header (Base64URL)',
        '.eyJzdWIiOiIxMjM0NTY3ODkwIiwicm9sZSI6ImFkbWluIn0   ← Payload (Base64URL)',
        '.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c   ← Signature (HMAC-SHA256)',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Decode & Verify / Sign',
          description:
            'Decode inspects Header & Payload and verifies the Signature when Secret Key is provided; Sign creates a new JWT from a JSON object.',
        },
        {
          name: 'Algorithm (HS256 / HS384 / HS512)',
          description:
            'Selects the HMAC-SHA variant used to sign or verify the token (256, 384, or 512 bits).',
        },
        {
          name: 'Secret Key',
          description:
            'The secret key used to verify an existing signature or sign a new JWT.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Stateless API Authentication (Bearer Token)',
          description:
            'After login, the client sends the JWT in the "Authorization: Bearer <token>" header on subsequent requests.',
        },
        {
          title: 'Single Sign-On (OAuth 2.0 & OpenID Connect)',
          description:
            'ID Tokens and many Access Tokens in modern OAuth/OIDC flows are formatted as JWTs.',
        },
        {
          title: 'Microservice Authorization',
          description:
            'Downstream services can verify the token signature locally without querying a central session store.',
        },
      ],
    },
  },
  json: {
    id: {
      title: 'Mengenal JSON Formatter',
      badge: 'Data Format',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'JSON (JavaScript Object Notation) adalah format pertukaran data berbasis teks yang ringan dan mudah dibaca manusia maupun mesin.',
        'Prettify / Minify memvalidasi sintaks lewat JSON.parse lalu memformat ulang dengan indentasi 2 spasi agar rapi, atau menghapus semua spasi/baris baru agar ukurannya sekecil mungkin.',
        'Escape / Unescape mengubah karakter khusus (seperti tanda kutip ganda " dan baris baru \\n) menjadi \\" dan \\\\n agar teks JSON bisa disisipkan dengan aman di dalam string kode atau variabel lingkungan.',
      ],
      exampleTitle: 'Contoh Prettify vs Escape',
      exampleLines: [
        'Minify : {"ok":true,"msg":"hi"}',
        'Escape : {\\"ok\\":true,\\"msg\\":\\"hi\\"}',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Prettify & Minify',
          description:
            'Prettify merapikan JSON dengan indentasi 2 spasi; Minify memadatkan JSON menjadi 1 baris.',
        },
        {
          name: 'Escape & Unescape',
          description:
            'Escape menyiapkan JSON agar aman masuk ke dalam string; Unescape mengembalikannya ke bentuk normal.',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Debugging Response & Payload REST API',
          description:
            'Merapikan JSON satu baris dari log server atau network inspector agar mudah dibaca.',
        },
        {
          title: 'Menyisipkan JSON di String / .env / Config',
          description:
            'Menggunakan Escape saat harus menaruh JSON di dalam variabel string, query SQL, atau file konfigurasi.',
        },
        {
          title: 'Validasi Sintaks JSON',
          description:
            'Mendeteksi koma berlebih (trailing comma), tanda kutip tunggal, atau kurung yang belum tertutup sebelum dipakai di aplikasi.',
        },
      ],
    },
    en: {
      title: 'Understanding JSON Formatter',
      badge: 'Data Format',
      howItWorksTitle: 'How It Works',
      steps: [
        'JSON (JavaScript Object Notation) is a lightweight, text-based data interchange format readable by both humans and machines.',
        'Prettify / Minify validates syntax with JSON.parse and either indents with 2 spaces for readability or strips whitespace to minimize payload size.',
        'Escape / Unescape converts special characters (like double quotes " and newlines) into \\" and \\n so JSON can be safely embedded inside a string literal or environment variable.',
      ],
      exampleTitle: 'Prettify vs Escape Example',
      exampleLines: [
        'Minify : {"ok":true,"msg":"hi"}',
        'Escape : {\\"ok\\":true,\\"msg\\":\\"hi\\"}',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Prettify & Minify',
          description:
            'Prettify formats JSON with 2-space indentation; Minify compacts JSON onto a single line.',
        },
        {
          name: 'Escape & Unescape',
          description:
            'Escape prepares JSON to be embedded inside a string; Unescape restores an escaped JSON string.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Debugging REST API Payloads & Logs',
          description:
            'Turn single-line minified API responses or server logs into readable indented JSON.',
        },
        {
          title: 'Embedding JSON in Strings or Env Vars',
          description:
            'Use Escape when passing JSON inside string literals, SQL queries, or configuration files.',
        },
        {
          title: 'Quick Syntax Validation',
          description:
            'Catch trailing commas, single quotes, or unclosed brackets before deploying.',
        },
      ],
    },
  },
  timestamp: {
    id: {
      title: 'Mengenal Timestamp Converter',
      badge: 'Epoch Time',
      howItWorksTitle: 'Logika Cara Kerja',
      steps: [
        'Unix Timestamp (Epoch Time) adalah jumlah detik (atau milidetik) yang telah berlalu sejak 1 Januari 1970 pukul 00:00:00 UTC.',
        'Karena berupa angka tunggal berbasis UTC, Unix Timestamp tidak terpengaruh perbedaan zona waktu (WIB, WITA, WIT, PST, dll.).',
        'Di aplikasi ini, angka dengan 13 digit atau lebih (≥ 10¹²) otomatis dibaca sebagai milidetik (ms), sedangkan angka yang lebih pendek dibaca sebagai detik (s).',
      ],
      exampleTitle: 'Contoh Konversi',
      exampleLines: [
        'Unix (Seconds)      : 1700000000',
        'Unix (Milliseconds) : 1700000000000',
        'ISO 8601 (UTC)      : 2023-11-14T22:13:20.000Z',
      ],
      optionsTitle: 'Opsi di Aplikasi Ini',
      options: [
        {
          name: 'Unix → Date',
          description:
            'Mengubah angka detik/milidetik menjadi format ISO 8601 (UTC), UTC String, dan waktu lokal browser.',
        },
        {
          name: 'Date → Unix',
          description:
            'Mengubah string tanggal (misalnya ISO 8601) menjadi Unix Timestamp dalam detik dan milidetik.',
        },
      ],
      useCasesTitle: 'Kegunaan di Pengembangan Aplikasi',
      useCases: [
        {
          title: 'Mengecek Masa Berlaku Token (JWT iat & exp)',
          description:
            'Klaim "iat" (issued at) dan "exp" (expiration) pada JWT selalu ditulis dalam Unix Timestamp (detik).',
        },
        {
          title: 'Debugging Log Server & Database',
          description:
            'Menerjemahkan angka timestamp dari log, event webhook, atau kolom database menjadi tanggal yang mudah dibaca.',
        },
        {
          title: 'Sinkronisasi Lintas Zona Waktu',
          description:
            'Menyimpan waktu sebagai Unix/UTC di backend agar tetap konsisten saat ditampilkan di zona waktu pengguna yang berbeda.',
        },
      ],
    },
    en: {
      title: 'Understanding Timestamp Converter',
      badge: 'Epoch Time',
      howItWorksTitle: 'How It Works',
      steps: [
        'A Unix Timestamp (Epoch Time) is the number of seconds (or milliseconds) elapsed since January 1, 1970 at 00:00:00 UTC.',
        'Because it is a single UTC-based number, Unix Timestamps are completely independent of local timezones.',
        'In this app, numbers with 13+ digits (≥ 10¹²) are automatically treated as milliseconds, while shorter numbers are treated as seconds.',
      ],
      exampleTitle: 'Conversion Example',
      exampleLines: [
        'Unix (Seconds)      : 1700000000',
        'Unix (Milliseconds) : 1700000000000',
        'ISO 8601 (UTC)      : 2023-11-14T22:13:20.000Z',
      ],
      optionsTitle: 'Options in This App',
      options: [
        {
          name: 'Unix → Date',
          description:
            'Converts seconds/milliseconds into ISO 8601 (UTC), UTC String, and browser local time.',
        },
        {
          name: 'Date → Unix',
          description:
            'Converts a date string (such as ISO 8601) into Unix seconds and milliseconds.',
        },
      ],
      useCasesTitle: 'Common Uses in App Development',
      useCases: [
        {
          title: 'Inspecting JWT Expiration (iat & exp)',
          description:
            'JWT "iat" (issued at) and "exp" (expiration) claims are always stored as Unix seconds.',
        },
        {
          title: 'Debugging Server Logs & Databases',
          description:
            'Translate numeric timestamps from logs, webhook events, or database records into human-readable dates.',
        },
        {
          title: 'Cross-Timezone Consistency',
          description:
            'Store timestamps in Unix/UTC on the backend so they render accurately in every user’s local timezone.',
        },
      ],
    },
  },
};
