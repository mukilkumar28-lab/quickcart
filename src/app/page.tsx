import Link from "next/link";

const steps = [
  { title: "Choose a store", text: "Find a supermarket near you and browse its real products and prices." },
  { title: "Order and pay", text: "Add items to your cart, pick a pickup time, pay online or at the store." },
  { title: "Show your QR code", text: "We pack your order. Walk in, show the QR code and collect it." },
];

const features = [
  { title: "AI Shopping Assistant", text: "Ask for a ₹500 grocery list and get suggestions from real store stock." },
  { title: "Smart Search", text: "Search in plain words, like \"sugar-free biscuits\"." },
  { title: "Budget Planner", text: "Tell us your budget and we plan your groceries within it." },
  { title: "Live Stock and Prices", text: "See what is available before you leave home." },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-green-50 px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-green-700 sm:text-5xl">
          Order Before You Arrive.
          <br />
          Pick Up Without Waiting.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-700">
          Skip the billing queue. Order from your nearby supermarket and collect
          your packed groceries with a QR code.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/stores"
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Find Nearby Supermarkets
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-green-600 px-6 py-3 font-semibold text-green-700 hover:bg-green-100"
          >
            Create Account
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">How it works</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-xl border border-gray-200 p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-600 font-bold text-white">
                {index + 1}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-green-50 px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-green-700">Why QuickCart?</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="rounded-xl bg-green-100 p-6 shadow-sm">
                <h3 className="font-semibold text-green-700">{feature.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}