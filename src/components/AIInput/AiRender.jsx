import React from "react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import AiInput from "./AiInput"; // 👈 your custom component

// ------------------ Navbar ------------------
const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 right-0 p-6 z-50 flex items-center gap-4"
    >
      <Button variant="ghost" className="text-neutral-200 hover:text-white">
        Login
      </Button>
      <Button variant="ghost" className="text-neutral-200 hover:text-white">
        Sign Up
      </Button>
      <Button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg rounded-full">
        Get Started
      </Button>
    </motion.nav>
  );
};

// ------------------ Main App ------------------
export default function App() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-black via-neutral-950 to-neutral-900 text-white overflow-hidden">
      
      {/* Floating Gradient Blobs (Gemini-like background effect) */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-indigo-500/30 to-purple-500/30 blur-3xl"
        animate={{ x: [0, 100, -100, 0], y: [0, -80, 80, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-r from-pink-500/20 to-blue-500/20 blur-3xl"
        animate={{ x: [0, -120, 120, 0], y: [0, 100, -100, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Centered Card with AiInput */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-2xl"
      >
        <Card className="rounded-2xl shadow-xl border border-neutral-800 backdrop-blur-lg bg-neutral-900/70">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
              Hey , Prince what's Toady..!
            </CardTitle>
          </CardHeader>

          <Separator className="my-2 bg-neutral-800" />
          

<CardDescription>
  <p className="text-center max-w-7xl">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Labore porro dolores animi doloremque..</p>
</CardDescription>
          <CardContent className="flex flex-col gap-6">
            {/* AiInput slot */}
            <div className="flex justify-center">
              <AiInput />
            </div>

            {/* Action buttons */}
     
          </CardContent>
        </Card>
      </motion.div>

      {/* Navbar */}
      <Navbar />
    </div>
  );
}
