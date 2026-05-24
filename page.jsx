export default function ASATPortal() {
  const schedule = [
    {
      day: 'Senin, 25 Mei 2026',
      subjects: [
        {
          time: '07.30 – 09.30',
          name: 'Bahasa Indonesia',
          links: {
            vii: 'https://forms.gle/fuBHFPK7jCzXsfrz8',
            viii: 'https://forms.gle/LJ8DC7Qvw1CLGGWB9',
          },
        },
        {
          time: '10.00 – 11.30',
          name: 'Al Qur’an Hadits',
          links: {
            vii: 'https://forms.gle/smQmDPMJ6H8ix9gPA',
            viii: 'https://forms.gle/o1E2f3hTJLHpgWGZ9',
          },
        },
      ],
    },
    {
      day: 'Selasa, 26 Mei 2026',
      subjects: [
        {
          time: '07.30 – 09.30',
          name: 'Bahasa Inggris',
          links: {
            vii: 'https://forms.gle/G22NSFRTCUmXGmM29',
            viii: 'https://forms.gle/vXzzZJX2dn2XydBb6',
          },
        },
        {
          time: '10.00 – 11.30',
          name: 'Akidah Akhlak',
          links: {
            vii: 'https://forms.gle/vztNp638y4zAXWxc8',
            viii: 'https://forms.gle/VivGgrZcuHSds45D6',
          },
        },
      ],
    },
  ];

  const lockScreen = () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
    alert('Mode ujian aktif.');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="p-10 text-center bg-blue-900">
            <h1 className="text-5xl font-black mb-4">
              ASESMEN SUMATIF AKHIR TAHUN
            </h1>
            <h2 className="text-3xl font-bold text-cyan-300">
              ASAT ONLINE
            </h2>
            <p className="mt-4 text-xl">
              MTS NURUL HUDA PAGEDONGAN
            </p>
            <p>Tahun Pelajaran 2025 / 2026</p>

            <button
              onClick={lockScreen}
              className="mt-6 px-8 py-4 rounded-2xl bg-red-500 font-bold"
            >
              AKTIFKAN MODE UJIAN
            </button>
          </div>

          <div className="p-8 grid gap-8">
            {schedule.map((day, index) => (
              <div key={index} className="bg-slate-800 rounded-2xl p-6">
                <h3 className="text-3xl font-bold text-cyan-300 mb-6">
                  {day.day}
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  {day.subjects.map((subject, idx) => (
                    <div key={idx} className="bg-slate-900 p-6 rounded-2xl">
                      <p className="text-yellow-300 font-bold">
                        {subject.time}
                      </p>

                      <h4 className="text-2xl font-black mt-2 mb-6">
                        {subject.name}
                      </h4>

                      <div className="grid gap-4">
                        <a
                          href={subject.links.vii}
                          target="_blank"
                          className="block text-center py-4 rounded-xl bg-cyan-500 font-bold"
                        >
                          Kelas VII
                        </a>

                        <a
                          href={subject.links.viii}
                          target="_blank"
                          className="block text-center py-4 rounded-xl bg-green-500 font-bold"
                        >
                          Kelas VIII
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
