interface Props {
  isLoading: boolean;
  type? : "button" | "submit"
}

export const ActionButton = ({isLoading,type="submit" }: Props) => {
  return (
    <button
      type={type}
      disabled={isLoading}
      className={`
        w-full py-5 rounded-[1.8rem] flex items-center justify-center gap-3 
        transition-all duration-300 font-black text-xl tracking-wider shadow-xl
        ${(isLoading) 
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none' 
          : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-700 hover:to-blue-600 active:scale-[0.97] shadow-blue-200'}
      `}
    >
      {isLoading ? (
        // Un spinner simple mientras carga
        <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      ) : (
        <>
          <svg className="w-6 h-6 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          <span>{isLoading ? 'LOADING.....' : 'START PROCESSING'}</span>
        </>
      )}
    </button>
  );
};