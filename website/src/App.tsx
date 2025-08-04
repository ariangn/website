import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import GooeySvgFilter from "./components/GooeySvgFilter"
import useDetectBrowser from "@/hooks/use-detect-browser"
import useScreenSize from "@/hooks/use-screen-size"
import About from "./pages/About"
import Projects from "./pages/Projects"
import Experience from "./pages/Experience"
import Contact from "./pages/Contact"

const TABS = [
  { name: "ABOUT", component: <About /> },
  { name: "PROJECTS", component: <Projects /> },
  { name: "EXPERIENCE", component: <Experience /> },
  { name: "CONTACT", component: <Contact /> },
]

export default function App() {
  const [activeTab, setActiveTab] = useState(0)
  const screenSize = useScreenSize()
  const browserName = useDetectBrowser()
  const isSafari = browserName === "Safari"

  return (
    <div className="relative w-dvw h-dvh flex justify-center p-8 font-calendas md:text-base text-xs sm:text-sm bg-[#561D18]">
      <div className="absolute top-6 flex justify-center z-50">
        <div className="px-4 py-4 rounded-xl text-3xl sm:text-5xl font-aria text-white flex items-center justify-center">
          aria nakamura nguyen
        </div>
      </div>
      <GooeySvgFilter
        id="gooey-filter"
        strength={screenSize.lessThan("md") ? 8 : 15}
      />

      <div className="w-11/12 md:w-4/5 relative mt-24">
        <div
          className="absolute inset-0"
          style={{ filter: "url(#gooey-filter)" }}
        >
          <div className="flex w-full ">
            {TABS.map((_, index) => (
              <div key={index} className="relative flex-1 h-8 md:h-12">
                {activeTab === index && (
                  <motion.div
                    layoutId="active-tab"
                    className="absolute inset-0 bg-[#8C6480]"
                    transition={{
                      type: "spring",
                      bounce: 0.0,
                      duration: isSafari ? 0 : 0.4,
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Content panel */}
          <div className="w-full bg-[#8C6480] overflow-hidden text-zinc-500">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  y: 50,
                  filter: "blur(10px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                exit={{
                  opacity: 0,
                  y: -50,
                  filter: "blur(10px)",
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeOut",
                }}
                className="p-8 md:p-12"
              >
                <div className="space-y-2 mt-4 sm:mt-8 md:mt-8">
                  {TABS[activeTab].component}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Interactive text overlay, no filter */}
        <div className="relative flex w-full ">
          {TABS.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className="flex-1 h-8 md:h-12"
            >
              <span
                className={`
                w-full h-full flex items-center justify-center
                ${activeTab === index ? "text-black" : "text-zinc-500"}
              `}
              >
                {tab.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
