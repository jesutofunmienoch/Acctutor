import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { universities, departments } from "@/lib/mock-data";

const Register = () => {
  const [showPw, setShowPw] = useState(false);
  const [uniId, setUniId] = useState("");

  const filteredDepts = departments.filter((d) => d.universityId === uniId);

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-primary-dark items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="h-14 w-14 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-primary-foreground font-display text-2xl font-bold">A</span>
          </div>
          <h2 className="font-display text-3xl font-extrabold text-primary-foreground mb-4">Join AcadEx</h2>
          <p className="text-primary-foreground/70 text-lg">Access thousands of past questions, notes, and more — completely free.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 bg-background overflow-y-auto">
        <motion.div className="w-full max-w-md py-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display text-sm font-bold">A</span>
            </div>
            <span className="font-display text-xl font-bold">AcadEx</span>
          </div>

          <h1 className="text-2xl font-display font-extrabold mb-2">Create your account</h1>
          <p className="text-muted-foreground text-sm mb-8">Start accessing academic resources today.</p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Full Name</label>
              <input type="text" placeholder="Adaeze Nwosu" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Email</label>
              <input type="email" placeholder="you@university.edu.ng" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Password</label>
                <div className="relative">
                  <input type={showPw ? "text" : "password"} placeholder="••••••••" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring pr-10" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Confirm Password</label>
                <input type="password" placeholder="••••••••" className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">University</label>
              <select value={uniId} onChange={(e) => setUniId(e.target.value)} className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select university</option>
                {universities.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
            {uniId && (
              <div>
                <label className="text-sm font-medium mb-1.5 block">Department</label>
                <select className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select department</option>
                  {filteredDepts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
            )}
            <div>
              <label className="text-sm font-medium mb-1.5 block">Level</label>
              <select className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select level</option>
                {["100", "200", "300", "400", "500"].map((l) => <option key={l} value={l}>{l} Level</option>)}
              </select>
            </div>
            <label className="flex items-start gap-2 text-sm cursor-pointer">
              <input type="checkbox" className="rounded border-input mt-0.5" />
              <span className="text-muted-foreground">I agree to the <span className="text-primary cursor-pointer">Terms of Service</span> and <span className="text-primary cursor-pointer">Privacy Policy</span></span>
            </label>
            <Link to="/dashboard">
              <button type="submit" className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
                Create Account
              </button>
            </Link>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Log in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
