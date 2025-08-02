"use client"
import { useLanguage } from "../contexts/LanguageContext"
import { Globe } from "lucide-react"

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="relative">
      <button
        onClick={() => setLanguage(language === "en" ? "fr" : "en")}
        className="flex items-center space-x-2 text-white/80 hover:text-pink-400 transition-colors"
      >
        <Globe className="w-5 h-5" />
        <span className="text-sm font-medium">{language.toUpperCase()}</span>
      </button>
    </div>
  )
}
