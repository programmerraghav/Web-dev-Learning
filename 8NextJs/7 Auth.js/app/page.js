"use client"
import { useSession, signIn, signOut } from "next-auth/react"
import Image from "next/image"

export default function Component() {
  const { data: session } = useSession()
  if (session) {
    return <>
      {console.log(session)}
      Signed in as {session.user.email} <br />
      <img src={session.user.image} alt="user image" />
      <button onClick={() => signOut()}>Sign out</button>
    </>
  }
  return <>
    Not signed in <br />
    <button onClick={() => signIn("github")}>Sign in using github</button>
  </>
}