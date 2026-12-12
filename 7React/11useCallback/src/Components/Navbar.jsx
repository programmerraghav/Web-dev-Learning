import React, { memo } from 'react'

const Navbar = (props) => {
    console.log("I am a Navbar")
    return (
        <div>
            <div>
                I am a {props.adjective} Navbar {props.getAdjective1()}
            </div>
            <button onClick={() => { props.setAdjective(props.getAdjective2()) }}>{props.getAdjective2()}</button>
            <div>
                I am end of Navbar {props.getAdjective3()}
            </div>
        </div>
    )
}

export default memo(Navbar)
