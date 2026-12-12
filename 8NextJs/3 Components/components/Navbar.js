import Link from "next/link"

const Navbar = () => {
  return (
    <nav className='flex justify-between px-6 bg-slate-800 text-white py-4'>
        <div className='logo font-bold'>Facebook</div>
        <ul className='flex gap-6'>
            <Link href="/" replace>Home</Link>
            <Link href="/about" replace>About</Link>
            <Link href="/contact" replace>Contact</Link>
        </ul>
    </nav>
  )
}

export default Navbar
