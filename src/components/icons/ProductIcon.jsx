const ProductIcon = ({width,height,color}) => {
    return(
<svg width={width} height={height} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.1667 3.5H5.83333C4.54467 3.5 3.5 4.54467 3.5 5.83333V22.1667C3.5 23.4553 4.54467 24.5 5.83333 24.5H22.1667C23.4553 24.5 24.5 23.4553 24.5 22.1667V5.83333C24.5 4.54467 23.4553 3.5 22.1667 3.5Z" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.5 9.33334H18.6667" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.33337 14H16.3334" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.8334 18.6667H18.6667" stroke={color} stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


    )
}
export default ProductIcon