import React from 'react'
import { createPortal } from 'react-dom'

const PortalContainer = (props) => {
  return createPortal(props.children, document.getElementById('portalEle'))
}

export default PortalContainer
