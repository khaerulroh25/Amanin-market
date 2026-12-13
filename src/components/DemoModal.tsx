"use client";

import React, { useState } from "react";
import { KitaPantauLogo } from "./KitaPantauLogo";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

const WHATSAPP_NUMBER = "6285814064274";

export function DemoModal({ isOpen, onClose, defaultTopic = "Jadwalkan Demo KitaPantau" }: DemoModalProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [deviceCount, setDeviceCount] = useState("100 - 500 Perangkat");
  const [useCase, setUseCase] = useState("MDM untuk Perangkat Cicilan");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Halo Tim *KitaPantau*, saya tertarik untuk *${defaultTopic}*.`,
      ``,
      `*Detail Calon Customer:*`,
      `• *Nama:* ${name}`,
      `• *Perusahaan/Bisnis:* ${company}`,
      phone ? `• *No. HP/WA:* ${phone}` : null,
      `• *Estimasi Perangkat:* ${deviceCount}`,
      `• *Kebutuhan Utama:* ${useCase}`,
      notes ? `• *Catatan:* ${notes}` : null,
      ``,
      `Mohon informasi jadwal sesi demo dan penjelasannya lebih lanjut. Terima kasih!`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#040e1a]/80 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#091e36] border border-[#1a3a5c] shadow-2xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Gradient */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#22ebcb] via-[#00bfa5] to-[#0ea5e9]" />

        <div className="p-6 sm:p-7">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <KitaPantauLogo size="sm" />
              <h3 className="text-xl font-bold text-white mt-3">
                Jadwalkan Demo Gratis
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Isi data singkat di bawah ini untuk terhubung langsung dengan spesialis produk KitaPantau via WhatsApp.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition cursor-pointer"
              aria-label="Tutup modal"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Nama Lengkap <span className="text-[#00bfa5]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full rounded-lg bg-[#061527] border border-[#1e3a5f] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00bfa5] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Nama Perusahaan / Bisnis <span className="text-[#00bfa5]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Contoh: PT Maju Bersama"
                  className="w-full rounded-lg bg-[#061527] border border-[#1e3a5f] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00bfa5] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Estimasi Jumlah Perangkat
                </label>
                <select
                  value={deviceCount}
                  onChange={(e) => setDeviceCount(e.target.value)}
                  className="w-full rounded-lg bg-[#061527] border border-[#1e3a5f] px-3.5 py-2.5 text-sm text-white focus:border-[#00bfa5] focus:outline-none"
                >
                  <option value="< 100 Perangkat">&lt; 100 Perangkat</option>
                  <option value="100 - 500 Perangkat">100 - 500 Perangkat</option>
                  <option value="500 - 1.000 Perangkat">500 - 1.000 Perangkat</option>
                  <option value="> 1.000 Perangkat">&gt; 1.000 Perangkat (Enterprise)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Kebutuhan Operasional
                </label>
                <select
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  className="w-full rounded-lg bg-[#061527] border border-[#1e3a5f] px-3.5 py-2.5 text-sm text-white focus:border-[#00bfa5] focus:outline-none"
                >
                  <option value="MDM untuk Perangkat Cicilan">MDM untuk Perangkat Cicilan</option>
                  <option value="Operasional Multi-Cabang">Operasional Multi-Cabang</option>
                  <option value="Distribusi & Kontrol Aplikasi">Distribusi & Kontrol Aplikasi</option>
                  <option value="Keamanan & Audit Perangkat">Keamanan & Audit Perangkat</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Nomor WhatsApp / Telepon (Opsional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Contoh: 0812xxxxxxxx"
                className="w-full rounded-lg bg-[#061527] border border-[#1e3a5f] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00bfa5] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Pesan / Pertanyaan Tambahan (Opsional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ceritakan singkat kebutuhan manajemen perangkat Anda..."
                className="w-full rounded-lg bg-[#061527] border border-[#1e3a5f] px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:border-[#00bfa5] focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="submit"
                className="w-full sm:flex-1 btn-teal text-white font-semibold text-sm py-3 px-5 rounded-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Kirim & Jadwalkan via WhatsApp</span>
                <span>→</span>
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Halo Tim Sales KitaPantau, saya ingin berkonsultasi mengenai platform MDM KitaPantau untuk bisnis saya."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center text-xs font-medium text-slate-300 hover:text-white py-2.5 px-4 rounded-lg border border-white/15 hover:bg-white/5 transition"
              >
                Chat Langsung
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
