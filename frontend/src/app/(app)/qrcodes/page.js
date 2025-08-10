'use client'

import { useState } from "react";
import Input from "@/components/Input";
import axios from "@/lib/axios";
import csrf from "@/lib/csrf";

export default function Page() {
    const [code, setCode] = useState("");
    const [qrSrc, setQrSrc] = useState("");

    const generateQrCode = async () => {
        await csrf()

        axios.post(`/api/qrcode/${encodeURIComponent(code)}`, {}, {
                responseType: 'blob' // recebe a imagem como blob
            })
            .then(res => {
                const url = URL.createObjectURL(res.data); // cria URL temporária
                setQrSrc(url);
            })
            .catch(error => {
                console.error("Erro ao gerar QR Code:", error);
            });
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Gerando QR Code para com csrf:", code);
        if (!code.trim()) return;

        generateQrCode();

        
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-4">
            <form onSubmit={handleSubmit} className="flex gap-2">
                <Input
                    placeholder="Digite algo"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                />
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                >
                Gerar QR
                </button>
            </form>

            {qrSrc && (
                <img
                    src={qrSrc}
                    alt="QR Code"
                    className="mt-4 border p-2 bg-white rounded"
                />
            )}
        </div>
    );
}
