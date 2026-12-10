import Image from "next/image";

const galleryImages = [
  { id: 10, title: "Forest Landscape", width: 400, heigth: 260 },
  { id: 20, title: "Workspace Setup", width: 400, heigth: 300 },
  { id: 30, title: "Morning Coffee", width: 400, heigth: 260 },
  { id: 40, title: "City Architechure", width: 400, heigth: 300 },
  { id: 50, title: "Coastal View", width: 400, heigth: 260 },
  { id: 60, title: "Minimalist Desk", width: 400, heigth: 300 },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Assignment 3: State Management, Middleware & Optimization
        </h1>
        <p className="text-slate-600">
          Use the navigation bar above to test Context API state, Middleware
          route protection, Image optimization, and ISR.
        </p>

        <div className="overflow-hidden rounded-lg">
          <Image
            src="https://picsum.photos/id/1/900/400"
            alt="Developer workspace hero"
            width={900}
            height={400}
            priority
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">
          Optimized & Lazy Gallery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"
            >
              <Image
                src={`https://picsum.photos/id/${img.id}/${img.width}/${img.heigth}`}
                alt={img.title}
                width={img.width}
                height={img.heigth}
                loading="lazy"
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-medium text-slate-800">{img.title}</h3>
                <p className="text-sm text-slate-500">
                  {img.width} x {img.heigth}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
