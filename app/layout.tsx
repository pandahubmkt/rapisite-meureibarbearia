import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Meu Rei Barbearia | Estilo Real',
  description: 'Barbearia moderna com tema vintage. Atendimento privado e personalizado. Visagismo completo para o homem moderno.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  )
}
