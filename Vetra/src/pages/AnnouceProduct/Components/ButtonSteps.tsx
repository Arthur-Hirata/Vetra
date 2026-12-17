interface ButtonPros{
    children:string
}
export default function ButtonSteps({children} : ButtonPros){
    return <div>
        <button type="button"
            className="
            w-full h-11 px-5
            flex items-center justify-center gap-2
            bg-[#DCEFE9]
            text-[#086B57]
            rounded-lg
            font-semibold text-sm
            transition-all duration-200
            hover:bg-[#CBE5DC]
            active:scale-[0.99]
            ">
             <span>{children}</span>

            <i className="fa-solid fa-arrow-right"></i>
        </button>
    </div>
}