# config/routes.rb dosyasının yeni ve temiz içeriği
Rails.application.routes.draw do
  # Sağlık kontrolü (opsiyonel ama iyi bir pratik)
  get "up" => "rails/health#show", as: :rails_health_check

  # API rotalarımız
  namespace :api do
    namespace :v1 do
      # /api/v1/courses için POST (create) ve GET (index) rotalarını tanımlar
      resources :courses, only: [:index, :create] 
    end
  end
end