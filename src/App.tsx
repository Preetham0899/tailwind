export default function App() {
  return (
    <div
      className="
        min-h-screen w-screen
        bg-blue-100 sm:bg-blue-200 md:bg-blue-300 lg:bg-blue-400
        dark:bg-slate-900
        flex flex-col items-center justify-center
        transition-colors duration-500
      "
    >
      
      <h1
        className="
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl
          font-bold
          text-blue-600 sm:text-blue-700 md:text-blue-800 lg:text-blue-900
          dark:text-blue-400
          text-center
        "
      >
        Responsive Heading
      </h1>

      
      <p
        className="
          mt-4
          text-base sm:text-lg md:text-xl lg:text-2xl
          text-slate-700 sm:text-slate-800 md:text-slate-900
          dark:text-slate-300
          text-center
          max-w-3xl px-4
        "
      >
        Resize your browser window — this text size and color will automatically adapt
        as the screen gets larger.
      </p>

    
      <div
        className="
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
          gap-6 max-w-6xl mx-auto mt-12 px-4
        "
      >
        <div
  className="
    p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg text-center
    transition-all duration-500 transform hover:scale-105 hover:shadow-2xl
    hover:bg-blue-200 dark:hover:bg-slate-700
  "
>
  <h2 className="text-xl font-semibold text-blue-600 dark:text-blue-400 animate-bounce">
     Responsive
  </h2>
  <p className="text-slate-600 dark:text-slate-300 mt-2">
    On small screens, this layout stacks vertically.
  </p>
</div>

        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg text-center transition-colors duration-500">
          <h2 className="text-xl font-semibold text-blue-600 dark:text-blue-400 animate-spin">
             Adaptive
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            On tablets, it becomes two columns.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg text-center transition-colors duration-500">
          <h2 className="text-xl font-semibold text-blue-600 dark:text-blue-400 animate-pulse">
            Scalable
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-2">
            On desktops, it expands to three columns.
          </p>
        </div>
        <button
  className="
    mt-8
    px-6 py-3
    text-white font-semibold
    text-lg sm:text-xl
    bg-gradient-to-r from-blue-500 to-purple-600
    rounded-full shadow-lg
    hover:scale-110 hover:shadow-2xl
    transition-all duration-500
    animate-wiggle
    dark:from-purple-500 dark:to-pink-600
    text-center
  "
>
  Custome animated button
</button>

      </div>
    </div>
  );
}
