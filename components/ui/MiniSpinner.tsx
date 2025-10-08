const MiniSpinner = ({isDark = false}:{isDark?:boolean}) => {
    return <div className={`w-6 h-6 border-t-2 border-r-2 ${isDark ? "border-slate-800" : "border-white"}  rounded-full animate-spin`}></div>
}

export default MiniSpinner