import { m } from "framer-motion";

const Loading = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5">
      <m.div
        className="relative w-12 h-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <m.div
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-white/70"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </m.div>
      <m.div
        className="font-mono text-xs tracking-widest uppercase text-gray-500"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        loading
      </m.div>
    </div>
  );
};

export default Loading;
