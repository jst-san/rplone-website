"use client";

import { useState } from "react";
import { FiDisc, FiMenu, FiX } from "react-icons/fi";

export default function LandingPage() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <header className="fixed inset-0 z-999 w-full h-max p-3">
        <div className="relative w-full h-20 flex items-center justify-between bg-foreground rounded-full px-6 border-2 border-text">
          <div className="text-5xl font-black text-shadow-[1px_1px_white] text-shadow-black text-yellow-300">
            X
          </div>
          <button
            className="relative z-1 group duration-150"
            onClick={() => setOpen(!open)}
          >
            <div className="absolute -z-1 w-full h-full bg-black rounded-md"></div>
            <div
              className={`${open ? "bg-fuchsia-400" : "bg-yellow-300"} relative p-3 border-2 border-black rounded-md -translate-0.25 duration-150 group-hover:-translate-0.5 group-hover:brightness-105 group-focus-visible:-translate-0.5 group-active:translate-0`}
            >
              <FiMenu
                className={`${!open ? "delay-150" : "scale-y-0"} duration-150`}
                size={18}
              />
              <FiX
                className={`${open ? "delay-150" : "scale-y-0"} duration-150 absolute left-1/2 top-1/2 -translate-1/2`}
                size={18}
              />
            </div>
          </button>
          <div
            className={`${open ? "max-h-74" : "max-h-0 py-0!"} duration-300 absolute -z-1 top-1/2 left-0 w-full pt-12 pb-2 bg-foreground rounded-b-md border-2 border-black overflow-hidden`}
          >
            <nav className="flex flex-col h-max">
              <a className="py-3 px-6 duration-150 hover:bg-muted-darker/90 active:bg-muted-dark/90">
                Menu 1
              </a>
              <a className="py-3 px-6 duration-150 hover:bg-muted-darker/90 active:bg-muted-dark/90">
                Menu 2
              </a>
              <a className="py-3 px-6 duration-150 hover:bg-muted-darker/90 active:bg-muted-dark/90">
                Menu 3
              </a>
              <a className="py-3 px-6 duration-150 hover:bg-muted-darker/90 active:bg-muted-dark/90">
                Menu 4
              </a>
              <a className="py-3 px-6 duration-150 hover:bg-muted-darker/90 active:bg-muted-dark/90">
                Menu 5
              </a>
            </nav>
          </div>
        </div>
      </header>
      <section className="relative z-1 min-h-max h-screen max-h-192 py-26 px-6">
        <div className="absolute inset-0 overflow-hidden flex">
          <div className="absolute left-6 top-12 w-32 h-32 bg-fuchsia-400 border-2 border-black rounded-full shadow-[3px_3px_0_black]"></div>
          <div className="absolute left-6 top-24 w-20 h-20 bg-emerald-400 border-2 border-black rounded-full shadow-[3px_3px_0_black]"></div>
          <div className="absolute -right-6 bottom-6 rotate-15 w-32 h-32 bg-cyan-400 border-2 border-black rounded-lg shadow-[3px_3px_0_black]"></div>
          <div className="absolute right-12 bottom-6 rotate-15 w-24 h-24 bg-yellow-300 border-2 border-black rounded-lg shadow-[3px_3px_0_black]"></div>
        </div>
        <div className="relative w-full h-full flex gap-6 flex-col items-center justify-center">
          <h1 className="text-5xl text-center w-full">
            <span className="text-yellow-300 text-shadow-[0.2rem_0.2rem_black] font-black">
              WELCOME TO
            </span>
            <br />
            <span className="font-black">X RPL ONE</span>
            <br />
            <span className="text-fuchsia-400 text-shadow-[0.2rem_0.2rem_black] text-shadow-brand-dark font-black">
              DIGITAL SPACE
            </span>
          </h1>
          <div className="flex gap-6">
            <button className="relative z-1 group duration-150">
              <div className="absolute -z-1 w-full h-full bg-black rounded-md"></div>
              <div className="bg-emerald-400 relative p-3 border-2 border-black rounded-md -translate-0.25 duration-150 group-hover:-translate-0.5 group-focus-visible:-translate-0.5 group-active:translate-0 group-hover:brightness-105">
                <span className="font-bold ">LIHAT PROYEK</span>
              </div>
            </button>
            <button className="relative z-1 group duration-150">
              <div className="absolute -z-1 w-full h-full bg-black rounded-md"></div>
              <div className="bg-cyan-400 relative p-3 border-2 border-black rounded-md -translate-0.25 duration-150 group-hover:-translate-0.5 group-focus-visible:-translate-0.5 group-active:translate-0 group-hover:brightness-105">
                <span className="font-bold ">JADWAL</span>
              </div>
            </button>
          </div>
        </div>
      </section>
      <section className="px-6 py-12 space-y-6">
        <div className="relative z-1 w-max">
          <h2 className="font-bold text-3xl">ABOUT US</h2>
          <hr className="absolute bottom-1 -z-1 w-full border-t-8 border-yellow-300" />
        </div>
        <div className="relative z-1 group">
          <div className="absolute inset-0 -z-1 bg-black rounded-2xl"></div>
          <img
            className="border-2 border-black rounded-2xl -translate-0.25 duration-150 group-hover:-translate-0.5"
            src="/images/image1.jpg"
          />
        </div>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
          quos porro suscipit ducimus est eligendi minima molestias temporibus
          animi ea eveniet laudantium, ipsam omnis natus tempore eius, corporis
          eos nihil.
        </p>
        <div className="flex flex-col gap-6">
          <div className="w-full relative z-1">
            <div className="absolute inset-0 -z-1 w-full h-full rounded-2xl bg-black"></div>
            <div className="p-6 bg-fuchsia-200 rounded-2xl border-2 border-black duration-150 -translate-0.5 hover:-translate-0.5">
              <h3 className="font-bold text-2xl">VISI</h3>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dicta
                veritatis nesciunt modi tempora doloremque aliquid harum libero.
                Harum provident omnis enim quod aspernatur repudiandae natus
                error, labore minima, minus accusamus.
              </p>
            </div>
          </div>
          <div className="w-full relative z-1">
            <div className="absolute inset-0 -z-1 w-full h-full rounded-2xl bg-black"></div>
            <div className="p-6 bg-cyan-200 rounded-2xl border-2 border-black duration-150 -translate-0.5 hover:-translate-0.5">
              <h3 className="font-bold text-2xl">MISI</h3>
              <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit:</p>
              <ul className="">
                <li className="inline-flex gap-3">
                  <span>1. </span>
                  <span>
                    Lorem, ipsum dolor sit amet consectetur adipisicing
                  </span>
                </li>
                <li className="inline-flex gap-3">
                  <span>2. </span>
                  <span>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Dicta veritatis nesciunt
                  </span>
                </li>
                <li className="inline-flex gap-3">
                  <span>3. </span>
                  <span>Lorem, ipsum dolor sit amet consectetur.</span>
                </li>

                <li className="inline-flex gap-3">
                  <span>4. </span>
                  <span>Lorem, ipsum dolor sit amet</span>
                </li>
                <li className="inline-flex gap-3">
                  <span>5. </span>
                  <span>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Dicta veritatis
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="px-6 py-12 space-y-6">
        <div className="relative z-1 w-max">
          <h2 className="font-bold text-3xl">STRUKTUR</h2>
          <hr className="absolute bottom-1 -z-1 w-full border-t-8 border-fuchsia-400" />
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-2xl">KETUA KELAS</h3>
            <p className="font-medium text-lg">John Doe</p>
          </div>
        </div>
      </section>
    </div>
  );
}
