# TypeScript Basics Assessment

A hands-on TypeScript project covering core language concepts through 10 progressive exercises. All exercises must pass `npm run typecheck` (zero errors) and `npm test` (all tests green). No `any` allowed.

## Results

```
33 passed, 0 failed
Zero type errors
```

## Tech Stack

- **Vite** — dev server and build tool
- **React** — UI layer
- **TypeScript** — strict mode, no `any`
- **tsx** — test runner

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # must show zero errors
npm test           # must show 0 failed
```

## Exercises

| # | Topic | Key Concepts |
|---|-------|-------------|
| 01 | Basic Types | Primitives, type aliases |
| 02 | Narrowing | `typeof`, type guards, control flow |
| 03 | Object Types | Interfaces, structural typing |
| 04 | Functions | Overloads, default params, rest params |
| 05 | Classes | Fields, methods, access modifiers |
| 06 | Interfaces | Extending, implementing |
| 07 | Debug the Types | Removing `any`, fixing real logic bugs |
| 08 | Generics | `<T>`, `keyof`, `T[K]`, discriminated `ApiResult<T>` |
| 09 | Discriminated Unions | Tagged unions, exhaustive `switch`, `never` |
| 10 | Real-World Data | Optional fields, literal unions, narrowing, array methods |

## Exercise Highlights

### Exercise 7 — Debug the Types
Started with a file full of `any`. Removing it revealed five real bugs:
- Wrong predicate (`> 50` instead of `>= 50`)
- Typo hidden by loose typing (`naem` → `name`)
- Uninitialised `max` variable returning `undefined`
- Falsy check breaking on a score of `0` (`||` → `??`)

### Exercise 8 — Generics
```ts
function firstOrNull<T>(items: T[]): T | null { ... }
function pluck<T, K extends keyof T>(obj: T, key: K): T[K] { ... }

type ApiResult<T> =
  | { ok: true;  data: T }
  | { ok: false; error: string };
```

### Exercise 9 — Discriminated Unions
```ts
type Notification = EmailNote | SmsNote | PushNote;

function describe(n: Notification): string {
  switch (n.type) {
    case "email": return `Email to ${n.address}`;
    case "sms":   return `SMS to ${n.phone}`;
    case "push":  return `Push to ${n.deviceId} (badge ${n.badge})`;
    default: {
      const _exhaustive: never = n; // compile error if a case is missing
      throw new Error(`Unhandled: ${_exhaustive}`);
    }
  }
}
```

### Exercise 10 — Real-World Data (Capstone)
Typed a full API response shape with optional fields, literal unions, and typed functions over the data:
```ts
type StudentRow = {
  id: number;
  name: string;
  email?: string;
  enrolment: "full-time" | "part-time";
  marks: number[];
};
```

## Rules

- ❌ No `any`, `as any`, or `@ts-ignore`
- ✅ `npm run typecheck` must show zero errors
- ✅ `npm test` must show zero failures# TypeScript-Assessment

Loom Video Link 
https://www.loom.com/share/c1e88fdb03204120a12a18a5b4c534f6
