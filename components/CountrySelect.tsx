"use client"
import { useState, useEffect } from "react"
import { MapPin, Search } from "lucide-react"

interface CountrySelectProps {
  value: string
  onChange: (country: string) => void
}

export default function CountrySelect({ value, onChange }: CountrySelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [userLocation, setUserLocation] = useState<string | null>(null)

  const countries = [
    "Nigeria",
    "Cameroon",
    "Ghana",
    "Kenya",
    "Ivory Coast",
    "Togo",
    "USA",
    "UK",
    "Canada",
    "France",
    "Germany",
    "Italy",
    "Spain",
    "South Africa",
    "Egypt",
    "Morocco",
    "Tunisia",
    "Algeria",
    "Senegal",
    "Mali",
    "Burkina Faso",
    "Niger",
    "Chad",
    "Benin",
  ]

  const filteredCountries = countries.filter((country) => country.toLowerCase().includes(searchTerm.toLowerCase()))

  // Auto-detect user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const response = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${position.coords.latitude}&longitude=${position.coords.longitude}&localityLanguage=en`,
            )
            const data = await response.json()
            if (data.countryName && countries.includes(data.countryName)) {
              setUserLocation(data.countryName)
            }
          } catch (error) {
            console.error("Error getting location:", error)
          }
        },
        (error) => {
          console.error("Geolocation error:", error)
        },
      )
    }
  }, [])

  const handleCountrySelect = (country: string) => {
    onChange(country)
    setIsOpen(false)
    setSearchTerm("")
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full glass-effect rounded-xl px-4 py-3 text-white text-left focus:outline-none focus:ring-2 focus:ring-pink-400 flex items-center justify-between"
      >
        <div className="flex items-center space-x-3">
          <MapPin className="w-5 h-5 text-white/50" />
          <span>{value}</span>
        </div>
        <div className="text-white/50">▼</div>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-effect rounded-xl border border-white/20 z-50 max-h-64 overflow-hidden">
          {/* Search */}
          <div className="p-3 border-b border-white/20">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
              <input
                type="text"
                placeholder="Search countries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/10 rounded-lg pl-10 pr-4 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </div>

          {/* Auto-detected location */}
          {userLocation && userLocation !== value && (
            <div className="p-2 border-b border-white/20">
              <button
                onClick={() => handleCountrySelect(userLocation)}
                className="w-full text-left px-3 py-2 text-green-400 hover:bg-white/10 rounded-lg transition-colors flex items-center space-x-2"
              >
                <MapPin className="w-4 h-4" />
                <span>{userLocation} (Detected)</span>
              </button>
            </div>
          )}

          {/* Countries list */}
          <div className="max-h-48 overflow-y-auto">
            {filteredCountries.map((country) => (
              <button
                key={country}
                onClick={() => handleCountrySelect(country)}
                className={`w-full text-left px-4 py-3 hover:bg-white/10 transition-colors ${
                  country === value ? "bg-pink-500/20 text-pink-400" : "text-white"
                }`}
              >
                {country}
              </button>
            ))}
          </div>

          {/* Custom country input */}
          <div className="p-3 border-t border-white/20">
            <input
              type="text"
              placeholder="Or type your country..."
              className="w-full bg-white/10 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-400"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  const customCountry = (e.target as HTMLInputElement).value.trim()
                  if (customCountry) {
                    handleCountrySelect(customCountry)
                  }
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
