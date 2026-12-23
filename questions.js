
const QUESTIONS = [

    {
        tr: "Yaş aralığınız nedir?",
        en: "What is your age range?",
        options: [
            ["18 yaş altı", "Under 18"],
            ["18–24", "18–24"],
            ["25–34", "25–34"],
            ["35–44", "35–44"],
            ["45–54", "45–54"],
            ["55–64", "55–64"],
            ["65 ve üzeri", "65 and over"]
        ]
    },

    {
        tr: "Yaşadığınız hanede kaç kişi bulunmaktadır?",
        en: "How many people live in your household?",
        options: [
            ["1 kişi", "1 person"],
            ["2 kişi", "2 people"],
            ["3 kişi", "3 people"],
            ["4 kişi", "4 people"],
            ["5 kişi ve üzeri", "5 or more people"]
        ]
    },

    {
        tr: "Günlük ortalama ne kadar su tükettiğinizi biliyor musunuz?",
        en: "Do you know your average daily water consumption?",
        options: [
            ["Evet", "Yes"],
            ["Yaklaşık olarak biliyorum", "Approximately"],
            ["Hayır", "No"]
        ]
    },

    {
        tr: "Evinizde su tüketimini ne sıklıkla takip ediyorsunuz?",
        en: "How often do you monitor water consumption at home?",
        options: [
            ["Her gün", "Daily"],
            ["Her hafta", "Weekly"],
            ["Her ay", "Monthly"],
            ["Nadiren", "Rarely"],
            ["Hiçbir zaman", "Never"]
        ]
    },

    {
        tr: "Ortalama duş süreniz ne kadardır?",
        en: "How long is your average shower?",
        options: [
            ["5 dakikadan az", "Under 5 minutes"],
            ["5–10 dakika", "5–10 minutes"],
            ["11–15 dakika", "11–15 minutes"],
            ["16–20 dakika", "16–20 minutes"],
            ["20 dakikadan fazla", "Over 20 minutes"]
        ]
    },

    {
        tr: "Diş fırçalarken musluğu kapatıyor musunuz?",
        en: "Do you turn off the tap while brushing your teeth?",
        options: [
            ["Her zaman", "Always"],
            ["Genellikle", "Usually"],
            ["Bazen", "Sometimes"],
            ["Hiçbir zaman", "Never"]
        ]
    },

    {
        tr: "Çamaşır ve bulaşık makinelerini tamamen dolduğunda çalıştırıyor musunuz?",
        en: "Do you run washing machines and dishwashers only when full?",
        options: [
            ["Her zaman", "Always"],
            ["Genellikle", "Usually"],
            ["Bazen", "Sometimes"],
            ["Hiçbir zaman", "Never"],
            ["Makine kullanmıyorum", "I do not use these appliances"]
        ]
    },

    {
        tr: "Evinizde en fazla suyun hangi alanda tüketildiğini düşünüyorsunuz?",
        en: "Where do you think most water is consumed in your home?",
        options: [
            ["Banyo", "Bathroom"],
            ["Mutfak", "Kitchen"],
            ["Çamaşır", "Laundry"],
            ["Bahçe", "Garden"],
            ["Diğer", "Other"],
            ["Bilmiyorum", "I do not know"]
        ]
    },

    {
        tr: "Su faturanızdaki tüketim miktarını kontrol ediyor musunuz?",
        en: "Do you check the consumption amount on your water bill?",
        options: [
            ["Her zaman", "Always"],
            ["Bazen", "Sometimes"],
            ["Hayır", "No"],
            ["Faturayı ben takip etmiyorum", "I do not manage the bill"]
        ]
    },

    {
        tr: "Türkiye'nin su kaynaklarının mevcut durumu hakkında ne kadar bilgi sahibisiniz?",
        en: "How much do you know about the current state of Türkiye's water resources?",
        options: [
            ["Çok bilgiliyim", "Very knowledgeable"],
            ["Orta düzeyde", "Moderately knowledgeable"],
            ["Az bilgiliyim", "Slightly knowledgeable"],
            ["Hiç bilgim yok", "Not knowledgeable"]
        ]
    },

    {
        tr: "Yaşadığınız şehirdeki barajların doluluk oranlarını takip ediyor musunuz?",
        en: "Do you follow reservoir water levels in your city?",
        options: [
            ["Düzenli olarak", "Regularly"],
            ["Bazen", "Sometimes"],
            ["Hayır", "No"]
        ]
    },

    {
        tr: "Bireysel su tasarrufunun ülke genelindeki su kaynaklarının korunmasına katkı sağlayacağını düşünüyor musunuz?",
        en: "Do you think individual water conservation helps protect national water resources?",
        options: [
            ["Kesinlikle katılıyorum", "Strongly agree"],
            ["Katılıyorum", "Agree"],
            ["Kararsızım", "Neutral"],
            ["Katılmıyorum", "Disagree"],
            ["Kesinlikle katılmıyorum", "Strongly disagree"]
        ]
    },

    {
        tr: "Su tasarrufu yapmanızı zorlaştıran etkenler nelerdir?",
        en: "What makes water conservation difficult for you?",
        multi: true,
        exclusive: 5,
        options: [
            ["Günlük alışkanlıklar", "Daily habits"],
            ["Ne kadar su tükettiğimi bilmemek", "Not knowing my consumption"],
            ["Tasarruf yöntemleri hakkında bilgi eksikliği", "Lack of knowledge about saving methods"],
            ["Evdeki diğer kişilerin alışkanlıkları", "Other household members' habits"],
            ["Tüketimi takip etmenin zor olması", "Difficulty tracking consumption"],
            ["Herhangi bir zorluk yaşamıyorum", "I have no difficulties"],
            ["Diğer", "Other"]
        ]
    },

    {
        tr: "Sizi su tasarrufu yapmaya en çok hangi durum teşvik eder?",
        en: "What motivates you most to save water?",
        options: [
            ["Ekonomik kazanç", "Financial savings"],
            ["Çevreyi korumak", "Protecting the environment"],
            ["Su kıtlığını önlemek", "Preventing water scarcity"],
            ["Gelecek nesilleri korumak", "Protecting future generations"],
            ["Ödüller ve hedefler", "Rewards and goals"],
            ["Diğer", "Other"]
        ]
    },

    {
        tr: "Daha önce su tüketimini takip eden bir uygulama kullandınız mı?",
        en: "Have you previously used a water tracking application?",
        options: [
            ["Evet", "Yes"],
            ["Hayır", "No"]
        ]
    },

    {
        tr: "Günlük su tüketiminizi takip edebileceğiniz ücretsiz bir uygulama kullanmayı düşünür müsünüz?",
        en: "Would you consider using a free daily water tracking application?",
        options: [
            ["Evet", "Yes"],
            ["Kararsızım", "Unsure"],
            ["Hayır", "No"]
        ]
    },

    {
        tr: "Günlük su tüketim bilgilerinizi uygulamaya manuel olarak girmeye istekli olur musunuz?",
        en: "Would you be willing to manually enter your daily water consumption?",
        options: [
            ["Evet", "Yes"],
            ["Kararsızım", "Unsure"],
            ["Hayır", "No"]
        ]
    },

    {
        tr: "Bir su tasarrufu uygulamasında hangi özelliklerin bulunmasını istersiniz?",
        en: "Which features would you like in a water conservation application?",
        multi: true,
        exclusive: 10,
        options: [
            ["Günlük, haftalık ve aylık tüketim grafikleri", "Daily, weekly and monthly consumption charts"],
            ["Kişiselleştirilmiş tasarruf önerileri", "Personalized conservation suggestions"],
            ["Tüketim sınırı aşıldığında bildirim", "Consumption limit notifications"],
            ["Tasarruf edilen suyun parasal karşılığı", "Financial value of water savings"],
            ["Sanal ağaç yetiştirme", "Growing a virtual tree"],
            ["Aile üyeleriyle ortak tasarruf hedefi", "Shared household conservation goals"],
            ["Türkiye'nin dijital su haritası", "Digital water map of Türkiye"],
            ["Baraj doluluk oranlarının gösterilmesi", "Reservoir water levels"],
            ["Kişisel tüketimin ülke ortalamasıyla karşılaştırılması", "Comparison with national average"],
            ["Toplumsal su tasarrufu simülasyonu", "Community water conservation simulation"],
            ["Hiçbiri", "None"],
            ["Diğer", "Other"]
        ]
    }

];

if (typeof module !== "undefined") {
    module.exports = QUESTIONS;
}
