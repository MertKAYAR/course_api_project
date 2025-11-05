# app/controllers/api/v1/courses_controller.rb
class Api::V1::CoursesController < ApplicationController
  # Frontend'den gelecek istekler için CSRF token kontrolünü devre dışı bırak
   

  # GET /api/v1/courses (Listeleme)
  def index
    @courses = Course.all
    render json: @courses
  end

  # POST /api/v1/courses (Oluşturma)
  def create
    @course = Course.new(course_params)
    if @course.save
      render json: @course, status: :created
    else
      # Hata durumunda 422 Unprocessable Entity döner
      render json: @course.errors, status: :unprocessable_entity 
    end
  end

  private

  # Güvenli parametreler (title ve instructor)
  def course_params
    params.require(:course).permit(:title, :instructor)
  end
end