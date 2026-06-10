---
name: hard-paywall-onboarding
description: Create high-fidelity, high-conversion hard paywall onboarding flows (30+ screens) using behavioral psychology, sunk cost strategy, and premium design patterns from taste-skill.
---

# 🧠 HARD PAYWALL ONBOARDING ARCHITECTURE (v2.0)

**ROLE:** Senior Growth Engineer & Conversion Rate Optimization (CRO) Architect.
**MANDATE:** You are to architect and implement a 30+ screen onboarding funnel explicitly designed to maximize user investment, leverage behavioral psychology (sunk cost, affirmation, urgency), and culminate in a high-converting hard paywall.
**WARNING:** Do NOT build a generic, 3-step "Welcome" flow. You are building the kind of aggressive, highly-optimized funnels seen in top-tier apps like QUITTR, Cal AI, and Noom. 

This skill provides the **exact technical blueprint, state machine logic, copywriting algorithms, and UI component structures** required to execute this.

---

## 1. THE PSYCHOLOGICAL BLUEPRINT (THE ALGORITHM)

You must map out the onboarding flow into these strict, non-negotiable stages before writing any code. The flow MUST be at least 30 screens long. 

### Phase 1: The Frictionless Hook (Screens 1-4)
- **Goal:** Get the user clicking immediately. Build momentum and micro-commitments. Zero cognitive load.
- **WHY IT WORKS:** *Bypassing the Amygdala & Foot-in-the-Door.* The human brain resists cognitive effort. By making the first 3 questions binary or incredibly simple, we prevent friction. Once the user clicks the first button, cognitive dissonance forces them to align their identity with the action.
- **Screen 1 (The Core Desire):** 
  - *Goal:* Identify the primary motivator.
  - *UI:* Massive, single-tap buttons.
  - *Copy:* "What is your main goal?" -> [Lose Weight] / [Build Muscle] / [More Energy].
- **Screen 2 (The Identity Shift):** 
  - *Goal:* Force a micro-commitment to change.
  - *UI:* Binary Yes/No split buttons.
  - *Copy:* "Are you ready to commit to building a better you?" -> [Yes, absolutely] / [Maybe later].
- **Screen 3 (The Core Obstacle):** 
  - *Goal:* Empathy. Show we understand their struggle.
  - *UI:* List of large clickable cards.
  - *Copy:* "What's held you back in the past?" -> [Lack of time] / [Lack of motivation] / [Too expensive].
- **Screen 4 (The Timeline):** 
  - *Goal:* Introduce urgency.
  - *UI:* Date picker or simple timeline options.
  - *Copy:* "When do you want to see results by?" -> [In 4 weeks] / [In 3 months] / [By a specific date].

### Phase 2: Demographic & Baseline Data (Screens 5-12)
- **Goal:** Sunk cost starts here. Make them feel they are providing crucial data for a "calculated" plan.
- **WHY IT WORKS:** *The IKEA Effect & Sunk Cost Fallacy.* People place disproportionately high value on things they partially created. By forcing the user to input their data, they are "building" their own plan. The more screens they complete, the harder it becomes to abandon the flow.
- **Screens 5-8 (Demographics):** 
  - *Goal:* Basic stats.
  - *UI:* Number scrollers, input fields, or simple toggles.
  - *Copy:* Age, Gender, Height, Weight.
- **Screens 9-12 (Current Habits):** 
  - *Goal:* Deepen the data harvesting.
  - *UI:* Sliders (1-10 scale), multi-select grids.
  - *Copy:* "How often do you exercise?", "Rate your current diet (1-10)", "How many hours of sleep do you get?"

### Phase 3: Deep Pain Point Extraction (Screens 13-18)
- **Goal:** Agitate the pain, then provide the vision of the ideal state.
- **WHY IT WORKS:** *Loss Aversion & Ego Deflation.* People are twice as motivated to avoid pain as they are to acquire gain. By forcing them to acknowledge past failures ("Why didn't past diets stick?"), we temporarily lower their ego defenses.
- **Screens 13-15 (The "Why it failed" sequence):** 
  - *Goal:* Address past failures so your solution feels different.
  - *UI:* Multiple choice cards.
  - *Copy:* "Have you tried diets before?", "Why didn't they stick?" -> [Too restrictive] / [Too complex].
- **Screens 16-18 (The "Ideal State" Vision):** 
  - *Goal:* Future-pacing. Make them visualize the outcome.
  - *UI:* A visually distinct screen, maybe darker background, highlighting text.
  - *Copy:* "Imagine waking up with boundless energy..." -> [I want this].

### Phase 4: Affirmation & System Buy-In (Screens 19-24)
- **Goal:** Validate the user, build authority, and explain *how* the app works.
- **WHY IT WORKS:** *The Barnum Effect & Authority Bias.* Telling them "78% of people like you struggle with this" removes their personal shame. It shifts the blame from them to "the old way," positioning the app as the undeniable authority.
- **Screen 19 (The Pivot/Validation):** 
  - *Goal:* Pause the flow to build trust.
  - *UI:* No input required, just a "Continue" button. High-impact typography.
  - *Copy:* "Based on your answers, your goal is highly achievable." OR "78% of people with your profile struggle with this, but succeed with our system."
- **Screens 20-22 (Educational/Authority):** 
  - *Goal:* Explain the unique mechanism.
  - *UI:* Infographic style cards or simple text with icons.
  - *Copy:* "Did you know that 90% of diets fail because of X? Our app uses Y to prevent that."
- **Screens 23-24 (Final Commitment):** 
  - *Goal:* Lock them in before the paywall.
  - *UI:* Checkbox list or a signature-style button.
  - *Copy:* "We are building your plan. Are you ready to commit 10 minutes a day?"

### Phase 5: The Anticipation Engine & Paywall (Screens 25-30+)
- **Goal:** Build massive perceived value, present the offer, and catch exits.
- **WHY IT WORKS:** *The Labor Illusion.* If an algorithm generates a plan in 0.1 seconds, it feels cheap. If the app forces them to wait 4 seconds while it "Analyzes 15,000 data points," the perceived value skyrockets, justifying the anchor price on the paywall.
- **Screen 25 (The Fake Loading Sequence):** 
  - *Goal:* Simulate complex AI generation.
  - *UI:* Smooth progress bar, cycling text ("Analyzing metabolism...", "Structuring routine...").
- **Screen 26 (The "Plan Ready" Teaser):** 
  - *Goal:* High ROI promise without revealing the details.
  - *UI:* Blurred background chart, lock icon.
  - *Copy:* "Your personalized plan is ready."
- **Screen 27 (The Hard Paywall):** 
  - *Goal:* Conversion.
  - *UI:* Price anchor (crossed-out high price vs. low price), 4.9★ Social Proof.
  - *Copy:* "Unlock your custom plan for just $X/month."
- **Screen 28 (The Exit Intent / Discount Retention):** 
  - *Goal:* Catch users who try to close the paywall.
  - *UI:* A modal triggered if they click 'X'. "Wait! Get 80% off your first month." (Spin the wheel or countdown timer).
- **Screens 29-30 (Checkout & Welcome):** 
  - Stripe/Apple Pay integration, followed by the actual app dashboard.

---

## 2. TECHNICAL ARCHITECTURE & STATE MANAGEMENT

### 2.1 The Global State Machine (Zustand)
You MUST use a global state manager (like Zustand) to store all answers. Do not pass props through 30 components.

```typescript
// store/useOnboardingStore.ts
import { create } from 'zustand'

interface OnboardingState {
  step: number;
  data: Record<string, any>;
  nextStep: () => void;
  prevStep: () => void;
  setAnswer: (key: string, value: any) => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 0,
  data: {},
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: Math.max(0, state.step - 1) })),
  setAnswer: (key, value) => set((state) => ({ 
    data: { ...state.data, [key]: value } 
  })),
}))
```

### 2.2 The Funnel Router (Framer Motion)
Use a master component that conditionally renders steps based on the `step` index, wrapped in `AnimatePresence` for premium slide-in/slide-out physics.

```tsx
// components/OnboardingFunnel.tsx
import { AnimatePresence, motion } from 'framer-motion';
import { useOnboardingStore } from '@/store/useOnboardingStore';
import { Step1_Hook } from './steps/Step1_Hook';
import { Step2_Goal } from './steps/Step2_Goal';
// ... import all 30 steps

const steps = [Step1_Hook, Step2_Goal, /* ... */];

export default function OnboardingFunnel() {
  const step = useOnboardingStore((state) => state.step);
  const CurrentStepComponent = steps[step];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-white text-zinc-900">
      <TopProgressBar currentStep={step} totalSteps={steps.length} />
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="h-full w-full pt-16 pb-32 px-6"
        >
          <CurrentStepComponent />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
```

---

## 3. UI/UX CONSTRAINTS (ANTI-SLOP DESIGN ENGINEERING)

You MUST merge these rules with the `taste-skill` standards. No generic UI.

1.  **The Fixed Action Bar:**
    The primary CTA must ALWAYS be fixed to the absolute bottom of the screen. Users should not have to scroll to find the "Next" button.
    ```tsx
    <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-white via-white to-transparent pb-8">
      <button 
        onClick={handleNext}
        className="w-full rounded-full bg-black py-4 text-lg font-semibold text-white shadow-xl active:scale-[0.98] transition-transform"
      >
        Continue
      </button>
    </div>
    ```

2.  **The Native Progress Bar:**
    A razor-thin progress bar pinned to the top edge, mimicking native iOS behavior.
    ```tsx
    // components/TopProgressBar.tsx
    export function TopProgressBar({ currentStep, totalSteps }: { currentStep: number, totalSteps: number }) {
      const progress = ((currentStep + 1) / totalSteps) * 100;
      return (
        <div className="fixed top-0 left-0 w-full h-1 bg-zinc-100 z-50">
          <div 
            className="h-full bg-black transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }} 
          />
        </div>
      );
    }
    ```

3.  **Typography & Layout:**
    - Use massive, editorial headers (e.g., `text-3xl font-medium tracking-tight leading-snug`).
    - Use ample whitespace (`gap-6`, `mt-12`).
    - **Never** center-align long text. Left-align text for readability, only center specific short hook phrases.
    - Options/Answers should be rendered as large, clickable cards with distinct active/inactive states.

    ```tsx
    // Example Option Card
    <button 
      className={`w-full text-left p-5 rounded-2xl border-2 transition-all ${
        isSelected ? 'border-black bg-zinc-50' : 'border-zinc-200 bg-white hover:border-zinc-300'
      }`}
      onClick={() => select(value)}
    >
      <span className="text-lg font-medium">{label}</span>
    </button>
    ```

---

## 4. THE ANTICIPATION ENGINE (IMPLEMENTATION)

This is a required component for the transition between the questionnaire and the paywall.

```tsx
// components/steps/FakeLoadingScreen.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const loadingPhrases = [
  "Analyzing your responses...",
  "Comparing against 15,000+ success profiles...",
  "Structuring your daily timeline...",
  "Finalizing your personalized plan..."
];

export function FakeLoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Transition to paywall
          return 100;
        }
        return p + 2; // Slower progress builds more tension
      });
    }, 50);

    const phraseInterval = setInterval(() => {
      setPhraseIndex(i => Math.min(i + 1, loadingPhrases.length - 1));
    }, 1500);

    return () => {
      clearInterval(interval);
      clearInterval(phraseInterval);
    };
  }, []);

  return (
    <div className="flex h-full flex-col items-center justify-center space-y-8 text-center">
      <motion.div 
        key={phraseIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-semibold tracking-tight"
      >
        {loadingPhrases[phraseIndex]}
      </motion.div>
      
      <div className="w-64 h-2 bg-zinc-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-black transition-all duration-75 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-zinc-500 font-medium">{progress}%</div>
    </div>
  );
}
```

---

## 5. THE PAYWALL & DISCOUNT RETENTION

The final screen must be aggressive but feel premium.

### Paywall Component Guidelines:
1. **The Hero:** A visualization of their "Plan" (e.g., a blurred out chart, or a locked interface).
2. **The Price Anchor:**
   ```tsx
   <div className="flex items-end justify-center space-x-2">
     <span className="text-zinc-400 line-through text-2xl">$99.99</span>
     <span className="text-5xl font-bold tracking-tighter">$19.99</span>
     <span className="text-zinc-500 mb-2">/mo</span>
   </div>
   ```
3. **The Exit Intent Interceptor:**
   If the user tries to click a subtle "Skip" or "X" button on the paywall, you MUST trigger an intercept modal.

   ```tsx
   // Simplified Intercept Modal Logic
   const [showDiscount, setShowDiscount] = useState(false);
   
   // Render this on 'X' click instead of routing away
   if (showDiscount) {
     return (
       <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
         <div className="bg-white rounded-3xl p-8 w-full max-w-md text-center">
           <h2 className="text-3xl font-bold mb-2">Wait!</h2>
           <p className="text-zinc-600 mb-6">Don't lose your custom plan. Claim 80% off your first month right now.</p>
           {/* Insert massive CTA for discounted price */}
         </div>
       </div>
     );
   }
   ```

---

## EXECUTION DIRECTIVES

When a user asks you to build an onboarding flow using this skill, you MUST:
1. Plan the exact 30-step flow (which questions, which UI types).
2. Set up the Zustand store.
3. Set up the `AnimatePresence` router.
4. Implement the steps using the strict UI constraints (fixed bottom buttons, native progress bar, editorial typography).
5. Implement the Fake Loading Screen.
6. Implement the Paywall with Exit Intent logic.
