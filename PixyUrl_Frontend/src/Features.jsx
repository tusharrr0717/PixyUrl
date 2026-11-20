const features = [
  {
    icon: "https://img.icons8.com/?size=100&id=16421&format=png&color=FFFFFF",
    title: "Quick Shorten",
    text: "Paste a long link and get a short one in one click.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=8284&format=png&color=FFFFFF",
    title: "QR Code",
    text: "Make a QR code for any short link and download it as an image.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=23176&format=png&color=FFFFFF",
    title: "Click Counter",
    text: "See how many times each of your links was opened.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=7867&format=png&color=FFFFFF",
    title: "Link Management",
    text: "View, copy, and delete all your links from one place.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=HmHl6f8qj6Aa&format=png&color=FFFFFF",
    title: "Google Login",
    text: "Sign in with your Google account. No new password needed.",
  },
  {
    icon: "https://img.icons8.com/?size=100&id=ZMkoCQBvE9ID&format=png&color=FFFFFF",
    title: "One-Click Copy",
    text: "Copy your short link with a single tap and share it anywhere.",
  },
];

export default function Features() {
  return (
    <div className=" w-screen">
        <section className="max-w-6xl mx-auto px-4 py-16 overflow-x-hidden text-white">
      <h2 className="text-3xl font-bold text-center mb-2">
        Everything you need
      </h2>
      <p className="text-center text-gray-500 mb-10">
        Simple tools to short, share, and track your links.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group rounded-2xl  bg-[#282828] p-6
                        transition duration-300
                       hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center
                            rounded-xl  text-2xl">
              <img src={f.icon} alt="" />
            </div>

            <h3 className="mb-1 text-lg font-semibold">{f.title}</h3>
            <p className="text-sm text-gray-600">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}