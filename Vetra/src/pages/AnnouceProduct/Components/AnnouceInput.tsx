interface AnnouceInputProps{
    placeholder:string
    value:string
    onChange: (value:string) => void
    type: "text" | "number"
    max?: number
    min?: number
    step?: number
}

export default function AnnouceInput({placeholder, value, onChange, type, max, min, step} : AnnouceInputProps){
    const isNearLimit = max ? value.length >= max * 0.9 : false
    return(
        <div className="w-full">
            <input  maxLength={max} min={type === "number" ? min : undefined} step={type === "number" ? step : undefined} type={type} value={value} onChange={event => onChange(event.target.value)}  placeholder={placeholder}  className=" w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text placeholder:text-text-secondary outline-none transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10"/>
            {max !== undefined && (
                <div className="flex justify-end mt-1">
                    <span
                        className={`text-xs transition-colors ${
                            isNearLimit ? "text-red-500 font-medium" : "text-text-secondary"
                        }`}
                    >
                        {value.length}/{max}
                    </span>
                </div>
            )}
        </div>
        
    )
}