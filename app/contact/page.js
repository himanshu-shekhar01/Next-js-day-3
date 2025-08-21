import React from 'react'
import Script from 'next/script'
const contact = () => {
  return (
    <div>
        <Script>
            {
                `alert("welcome in our contact page")`
            }
        </Script>
        This is contact
    </div>
  )
}

export default contact

export const metadata = {
  title: "About page - Connect with world",
  description: "This is about [page] and we connect with world by using it",
};