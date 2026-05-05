import BookingForm from '@/components/ui/BookingForm/BookingForm';


const CreateBookingServicePage = () => {
    return (
        <div className="min-h-screen flex items-center bg-white/13 justify-center px-4 py-12">
      <div className="relative flex w-full max-w-6xl gap-12 items-center">
        {/* Left side - Login Form */}
        <div className="flex-1 flex justify-center">
          <div className="w-full max-w-md bg-[#F54927]/5 rounded-2xl shadow-lg p-8">
            {/* form section */}
            <BookingForm />
          </div>
        </div>
      </div>
    </div>
    );
};

export default CreateBookingServicePage;