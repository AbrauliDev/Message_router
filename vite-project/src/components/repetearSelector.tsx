
 interface Props {
  selected : number;
  onSelect : (value : number) => void;
 }

export const RepeatSelector =  ({selected,onSelect} : Props ) => {
      const options = [5, 20, 50, 100];

   
    return (
 <div className="mb-10">
      <label className="block text-sm font-black text-gray-400 uppercase tracking-widest mb-4">
        Number of repetitions
      </label>
      <div className="grid grid-cols-5 gap-3">
        {options.map((val) => (
          <button
          type="button"
            key={val}
            onClick={ () => onSelect(val)}
            className={`py-4 rounded-2xl font-bold text-lg transition-all ${
              selected === val 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105' 
                : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
            }`}
          >
            {val}
          </button>
        ))}
        {/* Input de Otro */}
        <div className="bg-gray-50 rounded-2xl flex items-center px-4 border border-transparent focus-within:border-gray-200">
           <input 
           type="number"
           
           min={1}
           max={200}
           step="1" 
           placeholder="Other" 
           className="w-full bg-transparent text-center font-bold text-gray-400 outline-none" 
           onChange={
            (e) => onSelect(Number(e.target.value))
           }
           />
        </div>
      </div>
    </div>
    )
}