import { useState } from 'react'

export const Tabs = ({ value, onValueChange, className, children }) => {
  return (
    <div className={`tabs ${className || ''}`}>
      {children}
    </div>
  )
}

export const TabsList = ({ className, children }) => {
  return (
    <div className={`tabs-list ${className || ''}`}>
      {children}
    </div>
  )
}

export const TabsTrigger = ({ value, className, children, onClick }) => {
  return (
    <button 
      className={`tabs-trigger ${className || ''}`}
      onClick={() => onClick && onClick(value)}
    >
      {children}
    </button>
  )
}

export const TabsContent = ({ value, className, children }) => {
  return (
    <div className={`tabs-content ${className || ''}`}>
      {children}
    </div>
  )
}
