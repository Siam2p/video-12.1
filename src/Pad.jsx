
function Pad(props) {

  return (
    <button 
    onClick={() => {props.onClickHandler(props.id)}}
    className={`w-24 h-24 border-gray-600 border-4 rounded-md opacity-30 ${props.on && 'opacity-100'}`} style={{ backgroundColor: props.color }}></button>
  )
}

export default Pad