"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useUser } from "../../contexts/UserContext"
import { useLanguage } from "../../contexts/LanguageContext"
import Navbar from "../../components/Navbar"
import { CreditCard, Smartphone, Check, Crown, MessageCircle, Eye, Heart, Loader2 } from "lucide-react"
import { paymentService } from "../../lib/payment"
import toast from "react-hot-toast"

export default function PaymentPage() {
  const router = useRouter()
  const { user, isLoggedIn, currency, setUser } = useUser()
  const { t } = useLanguage()
  const [selectedMethod, setSelectedMethod] = useState<"monetbil" | "coolpay" | "">("")
  const [selectedPaymentType, setSelectedPaymentType] = useState<"mobile_money" | "card" | "paypal" | "">("")
  const [selectedProvider, setSelectedProvider] = useState<"mtn" | "orange" | "visa" | "mastercard" | "paypal" | "">("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState("")

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  const handlePayment = async () => {
    if (!selectedMethod || !selectedPaymentType) {
      toast.error("Please select a payment method")
      return
    }

    if (selectedPaymentType === "mobile_money" && !phoneNumber) {
      toast.error("Please enter your phone number")
      return
    }

    setIsProcessing(true)

    try {
      const paymentRequest = {
        amount: getAmountForCountry(user.country),
        currency: getCurrencyCode(user.country),
        method: selectedMethod,
        paymentType: selectedPaymentType,
        userId: user.id,
        email: user.email,
        phone: phoneNumber,
        provider: selectedProvider,
      }

      let result
      if (selectedMethod === "monetbil") {
        result = await paymentService.initializeMonetbilPayment(paymentRequest)
      } else {
        result = await paymentService.initializeCoolPayPayment(paymentRequest)
      }

      if (result.success && result.paymentUrl) {
        // Redirect to payment page
        window.location.href = result.paymentUrl
      } else {
        toast.error(result.error || "Payment initialization failed")
      }
    } catch (error: any) {
      toast.error(error.message || "Payment failed")
    } finally {
      setIsProcessing(false)
    }
  }

  const getAmountForCountry = (country: string) => {
    const amounts: Record<string, number> = {
      Cameroon: 2500,
      Nigeria: 5000,
      Ghana: 50,
      Kenya: 1500,
      "Ivory Coast": 1500,
      Togo: 1500,
      Canada: 25,
      USA: 20,
      UK: 15,
      France: 18,
    }
    return amounts[country] || 20
  }

  const getCurrencyCode = (country: string) => {
    const currencies: Record<string, string> = {
      Cameroon: "XAF",
      Nigeria: "NGN",
      Ghana: "GHS",
      Kenya: "KES",
      "Ivory Coast": "XOF",
      Togo: "XOF",
      Canada: "CAD",
      USA: "USD",
      UK: "GBP",
      France: "EUR",
    }
    return currencies[country] || "USD"
  }

  const features = [
    {
      icon: MessageCircle,
      title: "Unlimited Messages",
      description: "Send and receive unlimited messages with all members",
    },
    {
      icon: Eye,
      title: "Full Profile Access",
      description: "View complete profiles with all photos and details",
    },
    {
      icon: Heart,
      title: "Advanced Matching",
      description: "Get priority in search results and recommendations",
    },
    {
      icon: Crown,
      title: "VIP Badge",
      description: "Stand out with a premium VIP badge on your profile",
    },
  ]

  const paymentMethods = [
    {
      id: "monetbil" as const,
      name: "Monetbil",
      description: "MTN, Orange Mobile Money & More",
      icon: Smartphone,
      available: ["Cameroon", "Nigeria", "Ghana", "Kenya", "Ivory Coast", "Togo"].includes(user.country),
      types: ["mobile_money"],
      providers: {
        mobile_money: ["mtn", "orange"],
      },
    },
    {
      id: "coolpay" as const,
      name: "CoolPay",
      description: "Cards, PayPal, Mobile Money",
      icon: CreditCard,
      available: true,
      types: ["mobile_money", "card", "paypal"],
      providers: {
        mobile_money: ["mtn", "orange"],
        card: ["visa", "mastercard"],
        paypal: ["paypal"],
      },
    },
  ]

  if (user.has_paid) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <div className="glass-effect rounded-3xl p-12">
              <Crown className="w-24 h-24 text-yellow-400 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-white mb-4">You're Already Premium! 👑</h1>
              <p className="text-white/70 text-lg mb-8">Enjoy unlimited access to all CashyDate features</p>
              <button
                onClick={() => router.push("/dashboard")}
                className="bg-gradient-to-r from-pink-500 to-purple-500 px-8 py-4 rounded-full text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Crown className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t("payment.title")}</h1>
            <p className="text-xl text-white/70 mb-8">{t("payment.subtitle")}</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Features */}
            <div className="glass-effect rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6">What You Get:</h2>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-3 rounded-xl">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                      <p className="text-white/70 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment */}
            <div className="glass-effect rounded-3xl p-8">
              <div className="text-center mb-8">
                <div className="text-4xl font-bold text-pink-400 mb-2">{currency}</div>
                <p className="text-white/70">One-time payment • Lifetime access</p>
                <p className="text-white/50 text-sm mt-2">You will be charged in your local currency</p>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4 mb-6">
                <h3 className="text-white font-bold">Select Payment Gateway:</h3>
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => {
                      setSelectedMethod(method.id)
                      setSelectedPaymentType("")
                      setSelectedProvider("")
                    }}
                    disabled={!method.available}
                    className={`w-full p-4 rounded-xl border-2 transition-all ${
                      selectedMethod === method.id
                        ? "border-pink-400 bg-pink-400/20"
                        : method.available
                          ? "border-white/20 hover:border-white/40"
                          : "border-white/10 opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <method.icon className="w-8 h-8 text-pink-400" />
                      <div className="text-left">
                        <div className="text-white font-medium">{method.name}</div>
                        <div className="text-white/60 text-sm">{method.description}</div>
                      </div>
                      {selectedMethod === method.id && <Check className="w-6 h-6 text-pink-400 ml-auto" />}
                    </div>
                  </button>
                ))}
              </div>

              {/* Payment Types */}
              {selectedMethod && (
                <div className="space-y-4 mb-6">
                  <h3 className="text-white font-bold">Select Payment Type:</h3>
                  {paymentMethods
                    .find((m) => m.id === selectedMethod)
                    ?.types.map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setSelectedPaymentType(type)
                          setSelectedProvider("")
                        }}
                        className={`w-full p-3 rounded-lg border transition-all ${
                          selectedPaymentType === type
                            ? "border-pink-400 bg-pink-400/20"
                            : "border-white/20 hover:border-white/40"
                        }`}
                      >
                        <div className="text-white capitalize">
                          {type.replace("_", " ")} {type === "mobile_money" ? "💳" : type === "card" ? "💳" : "🌐"}
                        </div>
                      </button>
                    ))}
                </div>
              )}

              {/* Providers */}
              {selectedPaymentType && (
                <div className="space-y-4 mb-6">
                  <h3 className="text-white font-bold">Select Provider:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {paymentMethods
                      .find((m) => m.id === selectedMethod)
                      ?.providers[selectedPaymentType]?.map((provider) => (
                        <button
                          key={provider}
                          onClick={() => setSelectedProvider(provider)}
                          className={`p-3 rounded-lg border transition-all ${
                            selectedProvider === provider
                              ? "border-pink-400 bg-pink-400/20"
                              : "border-white/20 hover:border-white/40"
                          }`}
                        >
                          <div className="text-white capitalize text-sm">{provider}</div>
                        </button>
                      ))}
                  </div>
                </div>
              )}

              {/* Phone Number for Mobile Money */}
              {selectedPaymentType === "mobile_money" && (
                <div className="mb-6">
                  <label className="block text-white font-bold mb-2">Phone Number:</label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter your mobile money number"
                    className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:border-pink-400 focus:outline-none"
                  />
                </div>
              )}

              <button
                onClick={handlePayment}
                disabled={!selectedMethod || !selectedPaymentType || !selectedProvider || isProcessing}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 py-4 rounded-xl text-white font-bold text-lg hover:from-pink-600 hover:to-purple-600 transition-all pulse-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  `Pay ${currency} Now 💳`
                )}
              </button>

              <div className="mt-6 text-center">
                <p className="text-white/50 text-sm">🔒 Secure payment powered by {selectedMethod || "our partners"}</p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-white mb-8">What Our Premium Members Say</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { name: "Sarah K.", text: "Best investment I made! Found my perfect Sugar Daddy within a week." },
                { name: "Michael R.", text: "Premium features are worth every penny. Amazing connections!" },
                { name: "Fatima A.", text: "Finally a platform that delivers. Highly recommend upgrading!" },
              ].map((testimonial, index) => (
                <div key={index} className="glass-effect rounded-2xl p-6">
                  <p className="text-white/90 italic mb-4">"{testimonial.text}"</p>
                  <p className="text-pink-400 font-semibold">{testimonial.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
