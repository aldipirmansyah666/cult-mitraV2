"use client";
import { useState } from "react";
import { MessageCircle, AlertTriangle, X, ShieldCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import {
  generateRegistrationWhatsAppUrl,
  isValidIndonesianPhone,
  type RegistrationData,
} from "@/lib/utils";
import { siteConfig } from "@/config/site";

const processSteps = [
  { step: "01", title: "Isi Formulir Singkat", description: "Hanya 5 data dasar, 1 menit jadi." },
  { step: "02", title: "Kirim ke WA Admin", description: "Data awal terkirim ke Admin resmi." },
  { step: "03", title: "Verifikasi Lanjutan via Chat", description: "Admin meminta KTP & rekening via chat pribadi." },
  { step: "04", title: "Verifikasi Admin", description: "Tim Admin verifikasi <24 jam." },
  { step: "05", title: "Aktivasi Mitra", description: "Akun & PPID aktif." },
  { step: "06", title: "Mulai Transaksi", description: "Top up 10rb & jualan." },
];

const initial: RegistrationData = {
  namaLoket: "",
  pemilik: "",
  kota: "",
  jenisUsaha: "",
  noWhatsapp: "",
};

const inputClass =
  "mt-1 w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:bg-white focus:border-navy/30";

export default function DaftarPage() {
  const [form, setForm] = useState<RegistrationData>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof RegistrationData, string>>>({});
  const [showConfirm, setShowConfirm] = useState(false);

  function upd(k: keyof RegistrationData, v: string) {
    setForm((p) => ({ ...p, [k]: v }));
    if (errors[k]) {
      setErrors((p) => {
        const n = { ...p };
        delete n[k];
        return n;
      });
    }
  }

  function validate(): boolean {
    const e: Partial<Record<keyof RegistrationData, string>> = {};
    if (!form.namaLoket.trim()) e.namaLoket = "Wajib diisi";
    if (!form.pemilik.trim()) e.pemilik = "Wajib diisi";
    if (!form.kota.trim()) e.kota = "Wajib diisi";
    if (!form.jenisUsaha.trim()) e.jenisUsaha = "Wajib diisi";
    if (!form.noWhatsapp.trim()) e.noWhatsapp = "Wajib diisi";
    else if (!isValidIndonesianPhone(form.noWhatsapp))
      e.noWhatsapp = "Format No. WhatsApp salah (contoh: 0812xxxxxxx)";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit() {
    if (validate()) setShowConfirm(true);
  }

  function confirm() {
    setShowConfirm(false);
    const url = generateRegistrationWhatsAppUrl(form);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          badge="Pendaftaran Gratis • 1 Menit Jadi"
          title={
            <>
              Mulai Jadi{" "}
              <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
                Mitra Cult
              </span>
            </>
          }
          description="Formulir singkat 5 data dasar — dikirim via WhatsApp ke Admin resmi. Tanpa NIK, tanpa alamat lengkap, tanpa rekening. Tanpa biaya daftar."
          breadcrumb={[{ label: "Daftar" }]}
        />
        <section className="bg-[#FCFBF9] py-10">
          <Container>
            <div className="grid gap-8 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <h3 className="text-sm font-black text-navy">Proses Pendaftaran</h3>
                <div className="mt-4 space-y-3">
                  {processSteps.map((s) => (
                    <div key={s.step} className="flex gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border text-xs font-black text-navy">
                        {s.step}
                      </div>
                      <div>
                        <div className="text-sm font-bold">{s.title}</div>
                        <div className="text-xs text-muted">{s.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border bg-white p-4 text-xs leading-relaxed text-muted">
                  Pendaftaran gratis. Hanya 5 data dasar yang Anda isi — tanpa NIK/KTP, alamat
                  lengkap, email, maupun rekening. Deposit mulai Rp10.000 setelah akun aktif.
                </div>
                <div className="mt-4 rounded-2xl bg-navy p-4 text-white">
                  <div className="text-xs font-bold">Kenapa via WhatsApp?</div>
                  <p className="mt-1 text-xs text-white/70">
                    Tanpa backend ribet. Hanya data dasar ke Admin resmi{" "}
                    {siteConfig.whatsapp.displayNumber}. Ada bukti chat.
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold">
                    <ShieldCheck className="h-4 w-4" /> Cepat • Resmi • Minim Data
                  </div>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="rounded-3xl border bg-white p-6 sm:p-7">
                  <div className="text-base font-black text-navy">Formulir Pendaftaran Awal</div>
                  <p className="mt-1 text-xs text-muted">
                    5 field saja — verifikasi lanjutan dilakukan Admin via chat pribadi.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="namaLoket" className="text-sm font-semibold">
                        Nama Loket / Toko *
                      </label>
                      <input
                        id="namaLoket"
                        value={form.namaLoket}
                        onChange={(e) => upd("namaLoket", e.target.value)}
                        placeholder="Contoh: Loket Berkah Bekasi"
                        className={inputClass}
                      />
                      {errors.namaLoket && (
                        <div className="text-xs text-red-500 mt-1">{errors.namaLoket}</div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pemilik" className="text-sm font-semibold">
                        Nama Pemilik *
                      </label>
                      <input
                        id="pemilik"
                        value={form.pemilik}
                        onChange={(e) => upd("pemilik", e.target.value)}
                        placeholder="Nama lengkap pemilik"
                        className={inputClass}
                      />
                      {errors.pemilik && (
                        <div className="text-xs text-red-500 mt-1">{errors.pemilik}</div>
                      )}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="kota" className="text-sm font-semibold">
                          Kota / Kabupaten *
                        </label>
                        <input
                          id="kota"
                          value={form.kota}
                          onChange={(e) => upd("kota", e.target.value)}
                          placeholder="Contoh: Bekasi"
                          className={inputClass}
                        />
                        {errors.kota && (
                          <div className="text-xs text-red-500 mt-1">{errors.kota}</div>
                        )}
                      </div>
                      <div>
                        <label htmlFor="jenisUsaha" className="text-sm font-semibold">
                          Jenis Usaha *
                        </label>
                        <input
                          id="jenisUsaha"
                          value={form.jenisUsaha}
                          onChange={(e) => upd("jenisUsaha", e.target.value)}
                          placeholder="Warung / Toko / Konter / Loket"
                          className={inputClass}
                        />
                        {errors.jenisUsaha && (
                          <div className="text-xs text-red-500 mt-1">{errors.jenisUsaha}</div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="noWhatsapp" className="text-sm font-semibold">
                        No. WhatsApp *
                      </label>
                      <input
                        id="noWhatsapp"
                        inputMode="tel"
                        value={form.noWhatsapp}
                        onChange={(e) => upd("noWhatsapp", e.target.value)}
                        placeholder="Contoh: 0812xxxxxxx"
                        className={inputClass}
                      />
                      {errors.noWhatsapp && (
                        <div className="text-xs text-red-500 mt-1">{errors.noWhatsapp}</div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={submit}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-black text-white hover:bg-primary-hover"
                  >
                    Kirim via WhatsApp <MessageCircle className="h-4 w-4" />
                  </button>

                  <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[12px] leading-relaxed text-amber-800">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      🛡️ <b>Data Verifikasi Lanjutan:</b> Kelengkapan data verifikasi akun resmi
                      (seperti KTP &amp; Rekening pencairan komisi) akan diminta secara pribadi
                      oleh Admin via chat WhatsApp setelah pendaftaran awal terkirim.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <div className="text-sm font-black">Kirim Pendaftaran?</div>
            </div>
            <div className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between border-b py-1.5">
                <span className="text-muted">Loket</span>
                <span className="font-bold">{form.namaLoket}</span>
              </div>
              <div className="flex justify-between border-b py-1.5">
                <span className="text-muted">Pemilik</span>
                <span className="font-bold">{form.pemilik}</span>
              </div>
              <div className="flex justify-between border-b py-1.5">
                <span className="text-muted">Kota</span>
                <span className="font-bold">{form.kota}</span>
              </div>
              <div className="flex justify-between border-b py-1.5">
                <span className="text-muted">Usaha</span>
                <span className="font-bold">{form.jenisUsaha}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-muted">WhatsApp</span>
                <span className="font-bold">{form.noWhatsapp}</span>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border bg-white py-3 text-sm font-bold"
              >
                <X className="h-4 w-4" /> Batal
              </button>
              <button
                onClick={confirm}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-black text-white"
              >
                <MessageCircle className="h-4 w-4" /> Kirim
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
