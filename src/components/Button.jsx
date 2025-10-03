export default function Button({children, bg, hover , textColor , ...props}) {
  return (
    <button className={`${bg} ${hover} ${textColor} px-4 py-2 font-semibold uppercase rounded  cursor-pointer  `} {...props}>{children}</button>
  )
}