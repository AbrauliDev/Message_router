
 interface Props {
  text : string;
  setText : (value : string) => void;
  
 }

export const MessageInput = ({text,setText} : Props) => {
    return (
      <div className="relative mb-8">
      <textarea
      required = {true}
      minLength={1}
      maxLength={500}
      value={text}
      onChange={(e) => setText(e.target.value)}
        placeholder="Message"
        className="w-full p-5 pr-14 rounded-2xl border-2 outline-none h-36 resize-none transition-all border-slate-100 bg-slate-50 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          
      />
      <p>{text.length}/500</p>
      {/* Botón de Imagen flotante */}
      <button className="absolute bottom-4 right-4 p-3 bg-white border border-gray-100 rounded-xl shadow-sm text-blue-500 hover:bg-blue-50 transition-colors">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg> 
      </button>
    </div>
    );
};