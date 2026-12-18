"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in"
      )}
      style={{
        background: isActive ? "hsl(var(--background) / .8)" : "transparent",
        // backgroundImage:
        //   "linear-gradient(0deg, rgba(0, 0, 0, 0), rgb(0, 0, 0))",
      }}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0, // 3.5 for loading, .5 can be added for delay
        duration: 0.8,
      }}
    >
      {/* <div
        className="absolute inset-0 "
        style={{
          mask: "linear-gradient(rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0) 12.5%)",
        }}
      >
      </div> */}
      <div className={cn(styles.bar, "flex items-center justify-between gap-4")}>
        <Link href="/" className="flex items-center gap-2 justify-center group !static !left-auto shrink-0">
          <img
            src="/assets/logo.png"
            alt="Virajverse Logo"
            style={{ width: "32px", height: "32px" }}
            className="rounded-full border border-zinc-800 object-cover group-hover:scale-105 transition-all duration-300"
          />
          <span className="text-sm sm:text-base font-semibold normal-case tracking-tight text-slate-900 dark:text-zinc-100 group-hover:opacity-80 transition">
            {config.author}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 mr-auto ml-8 normal-case text-sm font-medium">
          <Link href="/projects" className="!static !left-auto text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition">
            Projects
          </Link>
          <Link href="/about" className="!static !left-auto text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition">
            About
          </Link>
          <Link href="/contact" className="!static !left-auto text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <FunnyThemeToggle className="w-8 h-8" />
          <Button
            variant={"ghost"}
            onClick={() => setIsActive(!isActive)}
            aria-label={isActive ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isActive}
            className={cn(
              styles.el,
              "m-0 px-2 h-8 bg-transparent flex items-center justify-center"
            )}
          >
            <div className="relative flex items-center">
              <motion.p
                variants={opacity}
                animate={!isActive ? "open" : "closed"}
              >
                Menu
              </motion.p>
              <motion.p variants={opacity} animate={isActive ? "open" : "closed"}>
                Close
              </motion.p>
            </div>
            <div
              className={`${styles.burger} ${
                isActive ? styles.burgerActive : ""
              }`}
            ></div>
          </Button>
        </div>
      </div>
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        className={styles.background}
      ></motion.div>
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
