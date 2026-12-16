interface AnnouceInputProps{
    placeholder:string
}
export default function AnnouceInput({placeholder} : AnnouceInputProps){
    return(
        <div>
            <input type="text"  placeholder={placeholder}  className=" w-full h-11 px-4 bg-white border border-border rounded-lg text-sm text-text placeholder:text-text-secondary outline-none transition-all duration-200 focus:border-green focus:ring-2 focus:ring-green/10"/>
        </div>
    )
}