function FlashCardApp() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-xl shadow-lg p-12">
          <div className="text-8xl mb-8">🌿</div>
          <h1 className="text-6xl font-bold text-green-800 mb-4">Hello, Botanists!</h1>
          <p className="text-xl text-green-600 mb-8">
            Welcome to your plant science companion
          </p>
          <div className="flex justify-center space-x-4 text-4xl">
            <span>🌱</span>
            <span>🌻</span>
            <span>🌳</span>
            <span>🌺</span>
            <span>🍃</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlashCardApp