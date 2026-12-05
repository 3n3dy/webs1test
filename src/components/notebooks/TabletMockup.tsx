export default function TabletMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[390px] rotate-2">
      <div className="rounded-[2.2rem] border-[10px] border-slate-900 bg-slate-900 p-2 shadow-[0_35px_90px_rgba(20,10,45,0.45)]">
        <div className="overflow-hidden rounded-[1.35rem] bg-white">
          <img
            src="/notebooks/day-in-order-preview.png"
            alt="Сторінка планера з планом дня, фокусами, задачами та нотатками"
            className="block w-full"
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute -right-8 top-10 h-2 w-40 rotate-[48deg] rounded-full bg-gradient-to-r from-slate-200 via-white to-slate-300 shadow-lg"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[4.6rem] top-[6.15rem] h-2 w-6 rotate-[48deg] rounded-full bg-purple-300"
      />
    </div>
  );
}
