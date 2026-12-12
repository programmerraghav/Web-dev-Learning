import Script from "next/script";

const contact = () => {
  return (
    <div>
      <Script >
        {`
        alert("Welcome to Contact page")
        `}
      </Script>
      I am contact
    </div>
  )
}

export default contact

export const metadata = {
  title: "Contact Facebook",
  description: "This is contact Facebook and we can connect with the world using facebook",
};
