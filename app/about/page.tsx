import Image from "next/image"

function About() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center overflow-hidden ">
      <img src="https://picsum.photos/300/200?random=1" alt="pic" />
      <Image src="https://picsum.photos/300/200?random=1" alt="pic" width={300} height={200} className="rounded-full shadow-2xl"/>
      <Image src="https://i.pravatar.cc/300?img=1" alt="pic" width={300} height={200} className="rounded-full shadow-2xl"/>
    </div>
  )
}

export default About