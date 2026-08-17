"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Phone,
  MessageCircle,
  Clock,
  Shield,
  FileText,
  MapPin,
  CheckCircle,
  Search,
  Thermometer,
  Wind,
  Wrench,
  Video,
  Droplets,
  Send,
} from "lucide-react"
import { useEffect, useState } from "react"
import type React from "react"

const PHONE_DISPLAY = "052-5487553"
const PHONE_TEL = "tel:052-5487553"
const WHATSAPP_URL = "https://wa.me/972525487553"

// דיווח המרות ל-Google Ads - פועל רק אם תג גוגל מותקן בדף
function trackConversion(action: "call" | "whatsapp" | "form") {
  if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
    ;(window as any).gtag("event", `lead_${action}`, { event_category: "leak_landing" })
  }
}

const services = [
  {
    icon: Thermometer,
    title: "איתור נזילות במצלמה תרמית",
    description: "המצלמה התרמית מזהה הבדלי טמפרטורה בקירות וברצפה ומאתרת את מקור הנזילה בדיוק מירבי - בלי לשבור ובלי לנחש",
  },
  {
    icon: Wind,
    title: "איתור נזילות בגז",
    description: "הזרקת גז ייעודי לצנרת ואיתור נקודת הדליפה המדויקת - השיטה האמינה ביותר לנזילות סמויות בצנרת לחץ",
  },
  {
    icon: Wrench,
    title: "תיקון נזילות מכל הסוגים",
    description: "לא רק מאתרים - גם מתקנים במקום: צנרת מים, ברזים, מחסומים, נזילות בקירות וברצפה. עבודה נקייה ואחריות מלאה",
  },
  {
    icon: Video,
    title: "צילום קווי ביוב וצנרת",
    description: "מצלמת סיב אופטי לאיתור סתימות, שורשים ושברים בקווי ביוב וניקוז - רואים בדיוק מה קורה בתוך הצינור",
  },
]

const steps = [
  { number: "1", title: "שיחת טלפון", description: "מתארים את הבעיה ומקבלים הערכת מחיר ותיאום הגעה מהיר" },
  { number: "2", title: "איתור מדויק", description: "מגיעים עם ציוד מתקדם ומאתרים את מקור הנזילה ללא הרס" },
  { number: "3", title: "תיקון במקום", description: "ברוב המקרים מתקנים את הנזילה באותו ביקור" },
  { number: "4", title: "דוח מסודר", description: "מקבלים דוח איתור מפורט - כולל לצורך הגשה לחברת הביטוח" },
]

const cities = [
  "תל אביב-יפו",
  "רמת גן",
  "גבעתיים",
  "בני ברק",
  "פתח תקווה",
  "חולון",
  "בת ים",
  "ראשון לציון",
  "קריית אונו",
  "אור יהודה",
  "גבעת שמואל",
  "רמת השרון",
  "הרצליה",
  "וכל גוש דן",
]

const faqs = [
  {
    question: "איך מאתרים נזילה בלי לשבור קירות?",
    answer:
      "אנחנו משתמשים בציוד ייעודי: מצלמה תרמית שמזהה רטיבות והבדלי טמפרטורה, ובדיקת גז שמאתרת דליפות בצנרת סמויה. כך מגיעים לנקודה המדויקת של הנזילה ופותחים רק היכן שצריך - אם בכלל.",
  },
  {
    question: "כמה עולה איתור נזילות?",
    answer:
      "המחיר תלוי בסוג הנזילה ובשיטת האיתור הנדרשת. בשיחת הטלפון תקבלו הערכת מחיר הוגנת ושקופה - בלי הפתעות. המחיר נסגר לפני תחילת העבודה.",
  },
  {
    question: "האם אני מקבל דוח לחברת הביטוח?",
    answer:
      "כן. לאחר האיתור תקבלו דוח מסודר עם ממצאים ותמונות, שמתאים להגשה לחברת הביטוח במסגרת פוליסת נזקי מים.",
  },
  {
    question: "האם אתם גם מתקנים את הנזילה?",
    answer:
      "כן, אנחנו מתקנים נזילות מכל הסוגים - צנרת מים, ברזים, נקודות חיבור, נזילות בקירות וברצפה. יוצא מן הכלל: מערכות צנרת סמויות של גיברית, שבהן אנו מבצעים איתור בלבד.",
  },
  {
    question: "כמה זמן לוקח איתור נזילה?",
    answer: "ברוב המקרים האיתור עצמו אורך בין שעה לשעתיים, תלוי במורכבות. אם ניתן לתקן במקום - נסיים את הכל באותו ביקור.",
  },
  {
    question: "מתי אתם זמינים?",
    answer: "אנחנו עובדים כל יום בין 7:00 בבוקר ל-20:00 בערב, בכל אזור גוש דן. אפשר גם להשאיר הודעה בוואטסאפ ונחזור אליכם במהירות.",
  },
]

export function LeakLandingPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    phone: "",
    city: "",
    serviceType: "",
    description: "",
  })

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    trackConversion("form")

    const message = `שלום אוהל אברהם!

השארתי פרטים בדף איתור נזילות:
👤 שם: ${formData.firstName}
📱 טלפון: ${formData.phone}
🏙️ עיר: ${formData.city}
💧 שירות: ${formData.serviceType}
📝 תיאור: ${formData.description || "לא סופק"}

אשמח לחזרה מהירה. תודה!`

    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div dir="rtl" className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50 text-right">
      {/* Header - ממוקד, בלי תפריט ניווט */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500/50">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo.jpg-rucAhXyGzIbtPNnAfeDz9FN5rQBBNt.jpeg"
                alt="אוהל אברהם - לוגו"
                className="w-full h-full object-contain bg-white"
              />
            </div>
            <div>
              <p className="font-bold text-slate-800 leading-tight">אוהל אברהם</p>
              <p className="text-xs text-blue-700 leading-tight">איתור נזילות ואינסטלציה</p>
            </div>
          </div>
          <Button
            asChild
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg"
          >
            <a href={PHONE_TEL} onClick={() => trackConversion("call")} className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span className="font-bold">{PHONE_DISPLAY}</span>
            </a>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* טקסט ראשי */}
            <div
              className={`text-center lg:text-right transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 rounded-full px-4 py-1.5 text-sm font-semibold mb-5">
                <Droplets className="h-4 w-4" />
                שירות בכל גוש דן · כל יום 7:00-20:00
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-slate-900">
                נזילה בבית?
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  מאתרים אותה בדיוק מירבי - בלי לשבור
                </span>
              </h1>

              <p className="text-base md:text-lg text-gray-700 font-medium mb-6 leading-relaxed">
                איתור נזילות במצלמה תרמית ובגז, תיקון במקום וצילום קווי ביוב - עם דוח מסודר לחברת הביטוח. שירות מקצועי,
                מחיר הוגן שנסגר מראש.
              </p>

              {/* נקודות אמון */}
              <div className="grid grid-cols-2 gap-2 lg:gap-3 mb-7 max-w-lg mx-auto lg:mx-0">
                {[
                  { icon: Search, text: "איתור ללא הרס" },
                  { icon: FileText, text: "דוח לביטוח" },
                  { icon: Clock, text: "הגעה מהירה" },
                  { icon: Shield, text: "אחריות על התיקון" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-white border border-blue-100 shadow-sm rounded-lg px-3 py-2.5"
                  >
                    <item.icon className="h-5 w-5 text-blue-600 shrink-0" />
                    <p className="text-slate-800 font-semibold text-sm">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* כפתורי יצירת קשר */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-700 hover:from-blue-700 hover:via-blue-800 hover:to-cyan-800 text-white shadow-xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 text-lg py-6"
                >
                  <a href={PHONE_TEL} onClick={() => trackConversion("call")} className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    <span>התקשרו עכשיו: {PHONE_DISPLAY}</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white shadow-xl transition-all duration-300 hover:scale-105 text-lg py-6"
                >
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackConversion("whatsapp")}
                    className="flex items-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>שלחו וואטסאפ</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* טופס לידים */}
            <div
              className={`transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <Card className="bg-white/95 backdrop-blur-xl border border-blue-100 shadow-2xl">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl md:text-2xl font-bold text-slate-900">
                    השאירו פרטים - נחזור אליכם מיד
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    בדיקת זמינות והערכת מחיר טלפונית - ללא התחייבות
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-4 lg:px-6 pb-6">
                  <form onSubmit={handleSubmit} className="space-y-3 lg:space-y-4">
                    <div className="space-y-1">
                      <Label htmlFor="firstName" className="font-semibold text-gray-700">
                        שם מלא *
                      </Label>
                      <Input
                        id="firstName"
                        required
                        placeholder="השם שלך"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="text-right bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 rounded-lg h-12 text-base"
                      />
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="phone" className="font-semibold text-gray-700">
                        טלפון *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        placeholder="050-0000000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="text-right bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 rounded-lg h-12 text-base"
                      />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <Label className="font-semibold text-gray-700">עיר *</Label>
                        <Select required onValueChange={(value) => setFormData({ ...formData, city: value })}>
                          <SelectTrigger className="text-right bg-white border-gray-200 focus:border-blue-500 rounded-lg h-12">
                            <SelectValue placeholder="בחר עיר" />
                          </SelectTrigger>
                          <SelectContent>
                            {cities.slice(0, 13).map((city) => (
                              <SelectItem key={city} value={city}>
                                {city}
                              </SelectItem>
                            ))}
                            <SelectItem value="אחר">אחר</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-1">
                        <Label className="font-semibold text-gray-700">מה הבעיה? *</Label>
                        <Select required onValueChange={(value) => setFormData({ ...formData, serviceType: value })}>
                          <SelectTrigger className="text-right bg-white border-gray-200 focus:border-blue-500 rounded-lg h-12">
                            <SelectValue placeholder="בחר שירות" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="איתור נזילה">איתור נזילה (רטיבות / טפטוף)</SelectItem>
                            <SelectItem value="תיקון נזילה">תיקון נזילה</SelectItem>
                            <SelectItem value="צילום קווים">צילום קווי ביוב / צנרת</SelectItem>
                            <SelectItem value="חשבון מים גבוה">חשבון מים גבוה מהרגיל</SelectItem>
                            <SelectItem value="אינסטלציה כללית">עבודת אינסטלציה אחרת</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label htmlFor="description" className="font-semibold text-gray-700">
                        תיאור קצר (לא חובה)
                      </Label>
                      <Textarea
                        id="description"
                        placeholder="למשל: רטיבות בקיר של חדר השינה"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="text-right bg-white border-gray-200 focus:border-blue-500 focus:ring-blue-500/20 rounded-lg min-h-[70px] text-base"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-700 hover:from-blue-700 hover:via-blue-800 hover:to-cyan-800 text-white shadow-xl transition-all duration-300 hover:scale-[1.02] py-4 rounded-lg text-lg font-bold"
                    >
                      <Send className="h-5 w-5 ml-2" />
                      שלחו ונחזור אליכם מיד
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* שירותים */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
              איך אנחנו מאתרים ומתקנים נזילות?
            </h2>
            <p className="text-gray-600 text-base lg:text-lg max-w-2xl mx-auto">
              ציוד מתקדם שמאפשר לאתר את מקור הנזילה במדויק - בלי לשבור קירות ובלי ניחושים
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border border-blue-100 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-5 lg:p-6 flex gap-4 items-start">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg mb-1.5">{service.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* תהליך העבודה */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 mb-3">כך זה עובד</h2>
            <p className="text-gray-600 text-base lg:text-lg">מהשיחה הראשונה ועד לדוח המסודר - תהליך פשוט ושקוף</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center bg-white rounded-xl border border-blue-100 shadow-md p-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 text-white font-bold text-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {step.number}
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* אזורי שירות */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <MapPin className="h-6 w-6 text-blue-600" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">אזורי שירות - גוש דן</h2>
          </div>
          <p className="text-gray-600 mb-8">מגיעים אליכם במהירות, כל יום בין 7:00 ל-20:00</p>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
            {cities.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 text-slate-800 rounded-full px-4 py-2 text-sm font-semibold"
              >
                <CheckCircle className="h-4 w-4 text-blue-600" />
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* שאלות נפוצות */}
      <section className="py-12 lg:py-16 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-8">שאלות נפוצות</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-white border border-blue-100 rounded-xl px-5 shadow-sm"
              >
                <AccordionTrigger className="text-right font-bold text-slate-900 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* קריאה אחרונה לפעולה */}
      <section className="py-12 lg:py-16 bg-gradient-to-r from-blue-700 via-blue-800 to-cyan-800 text-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <Droplets className="h-10 w-10 mx-auto mb-4 opacity-90" />
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3">כל דקה של נזילה עולה לכם כסף</h2>
          <p className="text-blue-100 text-base lg:text-lg mb-7 max-w-2xl mx-auto">
            רטיבות בקיר, טפטוף מתחת לכיור או חשבון מים חריג? התקשרו עכשיו ונאתר את הבעיה עוד היום
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-blue-800 hover:bg-blue-50 shadow-xl transition-all duration-300 hover:scale-105 text-lg py-6 font-bold"
            >
              <a href={PHONE_TEL} onClick={() => trackConversion("call")} className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white shadow-xl transition-all duration-300 hover:scale-105 text-lg py-6 font-bold"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackConversion("whatsapp")}
                className="flex items-center gap-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>וואטסאפ</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* פוטר מינימלי */}
      <footer className="bg-slate-900 text-gray-300 py-6 pb-24 lg:pb-6">
        <div className="container mx-auto px-4 lg:px-8 text-center text-sm space-y-1">
          <p className="font-bold text-white">אוהל אברהם - איתור נזילות ואינסטלציה בגוש דן</p>
          <p>
            טלפון:{" "}
            <a href={PHONE_TEL} className="text-blue-400 hover:underline" onClick={() => trackConversion("call")}>
              {PHONE_DISPLAY}
            </a>{" "}
            · שעות פעילות: כל יום 7:00-20:00
          </p>
        </div>
      </footer>

      {/* בר חיוג צף למובייל - קריטי להמרות בקמפיין */}
      <div className="fixed bottom-0 right-0 left-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-blue-100 shadow-[0_-4px_12px_rgba(0,0,0,0.1)] p-3">
        <div className="grid grid-cols-2 gap-3">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-cyan-700 hover:from-blue-700 hover:to-cyan-800 text-white font-bold shadow-lg"
          >
            <a href={PHONE_TEL} onClick={() => trackConversion("call")} className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              <span>התקשרו עכשיו</span>
            </a>
          </Button>
          <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackConversion("whatsapp")}
              className="flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              <span>וואטסאפ</span>
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
