// /temp_cypress_files/kurs_olusturma.js (veya .ts)

it('Başarılı bir kurs oluşturma', () => {
  // Verilen Adım: Kurs oluşturma sayfasına gittim
  cy.visit('/');
  cy.wait(1500); // Sayfanın yüklendiğini göstermek için 1.5 saniye bekle

  // When Adımı: "Kurs Adı" alanına "Yazılım Mimarisi" girdim
  cy.get('[aria-label="Kurs Adı"]').type('Yazılım Mimarisi');
  cy.wait(1000); // Yazma işlemini göstermek için 1 saniye bekle
  
  // And Adımı: "Eğitmen" alanına "Nurettin Şenyer" girdim
  cy.get('[aria-label="Eğitmen"]').type('Nurettin Şenyer');
  cy.wait(1000); // Yazma işlemini göstermek için 1 saniye bekle

  // And Adımı: "Oluştur" butonuna tıkladım
  cy.contains('button', 'Oluştur').click();
  cy.wait(3000); // En önemli an: API isteği gönderildi ve yeşil başarı mesajı geldi. 3 saniye burada kalsın.

  // Then Adımı: Kurs listesinde "Yazılım Mimarisi" kursunu görmeliyim
  cy.contains('div, p, h1, h2', 'Yazılım Mimarisi').should('be.visible');
  cy.wait(2000); // Başarı mesajını göstermek için 2 saniye bekle
});

// Artık testin kendisi 9.5 saniye sürüyor (1.5+1+1+3+2)
// /temp_cypress_files/kurs_olusturma.js (veya .ts) - DOSYANIN EN ALTINA EKLE

it('Başarılı bir kurs oluşturma (Tekrar 2)', () => {
  cy.visit('/');
  cy.wait(1500); 

  cy.get('[aria-label="Kurs Adı"]').type('Test Otomasyonu');
  cy.wait(1000);
  cy.get('[aria-label="Eğitmen"]').type('Ömer Durmuş');
  cy.wait(1000);

  cy.contains('button', 'Oluştur').click();
  cy.wait(3000); 

  cy.contains('div, p, h1, h2', 'Test Otomasyonu').should('be.visible');
  cy.wait(2000); 
});