import Image from "next/image"

export default function Sidenav() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 z-50 w-16 border-r border-gray-200 bg-white pt-3" aria-label="Side navigation">
      <div className="flex h-full w-full pt-6 flex-col items-center">
        <Image 
          src="/icon/logo.png" 
          alt="Tradehub" 
          width={32}
          height={32}
          className="mb-6 block h-8 w-8" 
        />
        <ul className="flex flex-col items-center gap-4.5">
          <li>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-none bg-transparent cursor-pointer hover:bg-gray-100" aria-label="Home">
              <Image src="/icon/home.png" 
                alt="Home" 
                width={20}
                height={20}
                className="block h-5.5 w-5.5" 
                />
            </button>
          </li>
          <li>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-none bg-transparent cursor-pointer hover:bg-gray-100" aria-label="Search">
              <Image 
              src="/icon/search.png" 
              alt="Search"
              width={20}
              height={20} 
              className="block h-5.5 w-5.5" />
            </button>
          </li>
          <li>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-none bg-transparent cursor-pointer hover:bg-gray-100" aria-label="Community">
              <Image 
              src="/icon/community.png" 
              alt="Community"
              width={20}
              height={20}
              className="block h-5.5 w-5.5" />
            </button>
          </li>
          <li>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-none bg-transparent cursor-pointer hover:bg-gray-100" aria-label="Messages">
              <Image 
              src="/icon/messages.png" 
              alt="Messages"
              width={20}
              height={20}
              className="block h-5.5 w-5.5" />
            </button>
          </li>
          <li>
            <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg border-none bg-transparent cursor-pointer hover:bg-gray-100" aria-label="Settings">
              <Image 
              src="/icon/settings.png" 
              alt="Settings"
              width={20}
              height={20}
              className="block h-5.5 w-5.5" />
            </button>
          </li>
        </ul>
      </div>
    </aside>
  )
}
