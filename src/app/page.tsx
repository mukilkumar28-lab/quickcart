export default function Home() 
{
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-green-50 p-6 text-center">
      <h1 className="text-5xl font-bold text-green-700">QuickCart</h1>
      <p className="mt-4 text-xl text-gray-700">
        Order Before You Arrive. Pick Up Without Waiting.
      </p>
      <button className="mt-8 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700">
        Find Nearby Supermarkets
      </button>
    </main>
  );
}