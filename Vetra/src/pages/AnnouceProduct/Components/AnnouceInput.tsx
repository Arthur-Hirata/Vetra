interface AnnouceInputProps{
    placeholder:string
    value:string
    onChange: (value:string) => void
    type: "text" | "number"
}
export default function AnnouceInput({placeholder, value, onChange, type} : AnnouceInputProps){
    return(
        <div>
            <input type={type} value={value} onChange={event => onChange(event.target.value)}  placeholder={placeholder}  className=" w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text placeholder:text-text-secondary outline-none transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10"/>
        </div>
    )
}