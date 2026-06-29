# Coding Standards

## Overview

Coding conventions for DevForge AI Python backend and TypeScript frontend. Aligns with TaskForge weekly code review checklist.

See [43_CODING_STANDARDS.md](43_CODING_STANDARDS.md), [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md).

---

## Python (Backend)

### Style

- **Formatter:** ruff format
- **Linter:** ruff check
- **Type hints:** Required on all public functions
- **Line length:** 100 characters
- **Imports:** isort via ruff; stdlib → third-party → local

### Patterns

```python
# Good: service layer
async def submit_quiz(self, user_id: UUID, day: int, answers: list[Answer]) -> QuizResult:
    ...

# Bad: logic in route
@router.post("/submit")
async def submit(answers: list, db=Depends(get_db)):
    score = sum(1 for a in answers if a.correct)  # don't do this here
```

### Rules

- Functions do one thing; max ~40 lines without justification
- No magic numbers — named constants
- Error handling at I/O boundaries (DB, API, file)
- Input validation via Pydantic at API boundary
- No N+1 queries — use joinedload/selectinload
- Docstrings on public service methods (one-line sufficient)

### Naming

| Type | Convention | Example |
|---|---|---|
| Modules | snake_case | `progress_service.py` |
| Classes | PascalCase | `ProgressService` |
| Functions | snake_case | `get_day_bundle` |
| Constants | UPPER_SNAKE | `QUIZ_PASS_THRESHOLD = 80` |

---

## TypeScript (Frontend)

### Style

- **Formatter:** Prettier
- **Linter:** ESLint (typescript-eslint)
- **Strict mode:** enabled in tsconfig

### Patterns

```typescript
// Good: typed props, hook for logic
interface DayCardProps {
  day: number;
  topic: string;
  progress: DayProgress;
}

export function DayCard({ day, topic, progress }: DayCardProps) {
  const { toggle } = useProgress();
  ...
}
```

### Rules

- Prefer functional components + hooks
- No `any` without explicit comment justification
- Colocate feature components in `features/`
- API types generated from OpenAPI where possible
- Extract magic strings to constants/enums

### Naming

| Type | Convention | Example |
|---|---|---|
| Components | PascalCase | `FlashcardDeck.tsx` |
| Hooks | camelCase, `use` prefix | `useDayBundle` |
| Stores | camelCase + `Store` | `authStore` |
| Types/Interfaces | PascalCase | `DayProgress` |

---

## Git Commit Messages

```
type(scope): short description

Optional body explaining why.

Types: feat, fix, docs, refactor, test, chore
```

Examples:
- `feat(quiz): add remediation trigger on consecutive failures`
- `docs(capstone): update Day 30 checklist`
- `fix(auth): rotate refresh token on use`

---

## Testing Standards

- Test file mirrors source: `progress_service.py` → `test_progress_service.py`
- One assert focus per test when practical
- Use factories/fixtures, not copy-paste setup
- Name tests: `test_unlock_blocked_when_quiz_failed_twice`

---

## TaskForge Checklist (Learner)

From master roadmap — apply weekly:
- [ ] Functions do one thing
- [ ] No magic numbers/strings
- [ ] Error handling at I/O boundaries
- [ ] Input validation at API boundaries
- [ ] No N+1 queries
- [ ] Tests: happy path + one edge case per endpoint
- [ ] README reflects current setup

---

## Related Documents

- [35_TESTING.md](35_TESTING.md)
- [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md)
- [12_BACKEND_ARCHITECTURE.md](12_BACKEND_ARCHITECTURE.md)
