# 🚀 Full Stack Geliştirme Projesi: RoR API, Next.js ve BDD/Cypress

Bu proje, modern bir Full Stack mimarisini temel alarak, Davranış Odaklı Geliştirme (BDD) yaklaşımının uçtan uca uygulanışını göstermektedir. Proje, tek bir temel senaryo ("Yeni Kurs Oluşturma") üzerinden geliştirme, test ve yayınlama süreçlerini kapsamaktadır.

## 🌟 Proje Mimarisi ve Teknoloji Yığını

Bu çalışma, öğrenilen pratikleri ve modern geliştirme standartlarını yansıtmaktadır.

| Katman | Teknoloji | Notlar |
| :--- | :--- | :--- |
| **Backend (API)** | Ruby on Rails 7.1+ (API Only) | Sadece CRUD (Create, Read, Update, Delete) operasyonları için API Endpoint'leri sunar. Veritabanı olarak SQLite3 kullanılmıştır. |
| **Frontend (UI)** | Next.js / React | Backend API'si ile iletişim kuran dinamik kullanıcı arayüzü. |
| **Test / Kalite** | Cypress & BDD (Gherkin/JS) | Uçtan uca (E2E) test otomasyonu ve Davranış Odaklı Geliştirme metodolojisi. |

---

## 🛡️ Etik Beyan ve Geliştirme Süreci

Bu çalışma, Dr. Öğr. Üyesi **Nurettin Şenyer** ve Arş. Gör. **Ömer Durmuş** tarafından belirlenen etik kurallar ve akademik hedefler doğrultusunda hazırlanmıştır. Geliştirme sürecimizde, TDD/BDD pratiklerine ve açık kaynak lisans kurallarına tam uyum sağlanmıştır.

### Geliştirme Adımları: Kırmızıdan Yeşile (FAIL $\rightarrow$ SUCCESS)

Haftalık hedefimiz olan tek senaryo ("Yeni Kurs Oluşturma") şu adımlarla tamamlanmıştır:

1.  **Kıpkırmızı (FAIL):** Senaryo (Gherkin) ve Cypress testi yazıldı. Henüz kod yazılmadığı için test **%100 FAIL** oldu. (Kanıt: [İlk FAIL Ekran Görüntüsü Linki])
2.  **Geliştirme (TDD/Backend):** RoR'da API Endpoint'leri ve Postman testi (`POST 201 Created`) tamamlandı.
3.  **Geliştirme (BDD/Frontend):** Next.js'de form oluşturuldu ve API entegrasyonu yapıldı.
4.  **Yemyeşil (SUCCESS):** Uçtan uca Cypress testi tekrar çalıştırıldı ve **%100 SUCCESS** sonucu alındı. (Kanıt: [Yemyeşil SUCCESS Ekran Görüntüsü Linki])

---

## ⚙️ Projeyi Çalıştırma Adımları

**Ön Gereksinimler:** Ruby 3.3+, Node.js LTS, nvm/rbenv, Cypress.

1.  **Depoyu Klonlayın:**
    ```bash
    git clone [DEPO_ADRESİNİZ]
    cd [DEPO_KLASÖRÜ]
    ```

2.  **Backend Kurulumu:**
    ```bash
    cd backend
    bundle install
    rails db:create
    rails server -p 3001
    ```

3.  **Frontend Kurulumu:**
    ```bash
    cd ../frontend
    npm install
    npm run dev
    ```

4.  **Testleri Çalıştırma ve Video İzleme:**
    ```bash
    cd frontend
    npx cypress open 
    # Veya Video Kaydı İçin:
    # npx cypress run
    ```
---
`[YOUTUBE_VİDEO_LİNKİ]`
