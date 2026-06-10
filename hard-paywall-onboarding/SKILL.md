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

You must map out the onboarding flow into these strict, non-negotiable stages before writing any code:

### Stage 1: The Frictionless Hook (Screens 1-3)
- **Goal:** Get the user clicking immediately. Build micro-commitments.
- **Rules:** 
  - Massive, single-tap buttons.
  - Binary questions (Yes/No) or simple scales.
  - Zero cognitive load. The question must be answerable in < 1 second.
  - *Example:* "Do you want to lose weight?" -> [Yes, absolutely] / [Just a little].

### Stage 2: Sunk Cost & Data Harvesting (Screens 4-20)
- **Goal:** Make the user feel they have invested significant time and given highly specific data, making the resulting "custom plan" feel invaluable.
- **Rules:**
  - Ask detailed, specific questions (demographics, habits, pain points, desired outcomes).
  - Use varied input methods (Sliders, Multiple Choice, Toggle grids) to avoid fatigue.
  - *Psychological Trigger:* The more questions they answer, the harder it is to abandon the flow.

### Stage 3: Affirmation & Validation (Screens 21-23)
- **Goal:** Pause the flow to validate the user and build trust.
- **Rules:**
  - Show a screen that says: "You are not alone." or "78% of people in your demographic struggle with this."
  - Show a screen that says: "You are taking the right step. Based on your answers, success is highly probable."

### Stage 4: The Anticipation Engine (The Fake Loading Sequence)
- **Goal:** Build massive perceived value for the generated plan.
- **Rules:**
  - The user must sit through a 3-5 second animated loading screen.
  - *Crucial:* Cycle through text that makes it look like complex AI processing is happening:
    - "Analyzing your responses..." -> "Comparing against 10,000+ data points..." -> "Structuring your daily routine..." -> "Finalizing your custom plan..."
  - Use `framer-motion` for a smooth, slow-filling progress bar.

### Stage 5: The Hard Paywall & The Lock-In (Screens 25+)
- **Goal:** Convert the highly-invested user.
- **Rules:**
  - **Header:** "Your personalized plan is ready."
  - **Social Proof:** Show a 4.9★ rating right above the CTA.
  - **The Offer:** Anchor pricing. Show a high "Standard Price" crossed out, next to their "Custom Plan Price".
  - **The CTA:** "Get My Plan" or "Unlock My Routine".
  - **The Safety Net (Discount Retention):** If the user clicks the "X" or tries to go back, intercept them with a modal: "Wait! Get 80% off your first month." Use a "Spin the Wheel" or countdown timer for extreme urgency.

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
