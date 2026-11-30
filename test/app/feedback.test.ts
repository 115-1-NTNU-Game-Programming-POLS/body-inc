import { describe, expect, it } from 'vitest';
import feedbackJson from '../../content/feedback.json';
import stringsJson from '../../content/strings/zh-TW.json';
import enemiesJson from '../../content/enemies.json';
import { feedbackProblems, noteFields, noteText, type FeedbackTable, type StringTable } from '../../src/app/feedback.ts';
import { KeyboardInput, sharedKeys } from '../../src/app/input.ts';
import { loadEnemyTable } from '../../src/core/index.ts';

const FEEDBACK = feedbackJson as unknown as FeedbackTable;
const STRINGS = stringsJson as StringTable;
const TABLE = loadEnemyTable(enemiesJson);

const key = (type: string, code: string, repeat = false) => Object.assign(new Event(type), { code, repeat });

describe('keyboard input adapter', () => {
  it('a tap that goes down and up between two ticks is still pressed once', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'KeyJ'));
    target.dispatchEvent(key('keyup', 'KeyJ'));
    expect(input.sample()).toMatchObject({ attack: false, attackPressed: true });
    expect(input.sample()).toMatchObject({ attackPressed: false });
  });

  it('holding reports held every tick but pressed only once, ignoring key repeat', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'Space'));
    expect(input.sample()).toMatchObject({ dodgePressed: true });
    target.dispatchEvent(key('keydown', 'Space', true));
    expect(input.sample()).toMatchObject({ dodgePressed: false });
    target.dispatchEvent(key('keydown', 'KeyJ'));
    target.dispatchEvent(key('keydown', 'KeyJ', true));
    expect(input.sample()).toMatchObject({ attack: true, attackPressed: true });
    expect(input.sample()).toMatchObject({ attack: true, attackPressed: false });
  });

  it('a key still held after a blur counts as held again on its next repeat, without a new press', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'KeyD'));
    input.sample();
    target.dispatchEvent(new Event('blur'));
    expect(input.sample().move).toEqual({ x: 0, y: 0 });
    target.dispatchEvent(key('keydown', 'KeyD', true));
    expect(input.sample()).toMatchObject({ move: { x: 1, y: 0 }, attackPressed: false, dodgePressed: false });
    target.dispatchEvent(key('keydown', 'KeyJ'));
    input.sample();
    target.dispatchEvent(new Event('blur'));
    target.dispatchEvent(key('keydown', 'KeyJ', true));
    expect(input.sample()).toMatchObject({ attack: true, attackPressed: false });
  });

  it('E and Enter interact, once per press', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'KeyE'));
    expect(input.sample()).toMatchObject({ interactPressed: true });
    expect(input.sample()).toMatchObject({ interactPressed: false });
    target.dispatchEvent(key('keydown', 'Enter'));
    expect(input.sample()).toMatchObject({ interactPressed: true });
  });

  it('a new scene forgets earlier presses but not the keys still held', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'Enter'));
    target.dispatchEvent(key('keydown', 'KeyD'));
    input.clearPresses();
    expect(input.sample()).toMatchObject({ move: { x: 1, y: 0 }, interactPressed: false });
  });

  it('keys held when the title hands over are ignored until released, then work again', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'KeyJ'));
    target.dispatchEvent(key('keydown', 'KeyD'));
    input.ignoreHeld();
    // The OS repeat of the chosen key must not bring it back.
    target.dispatchEvent(key('keydown', 'KeyJ', true));
    expect(input.sample()).toMatchObject({ attack: false, attackPressed: false, move: { x: 0, y: 0 } });
    target.dispatchEvent(key('keyup', 'KeyJ'));
    target.dispatchEvent(key('keydown', 'KeyJ'));
    expect(input.sample()).toMatchObject({ attack: true, attackPressed: true });
    // A key pressed after the hand-over is never ignored.
    target.dispatchEvent(key('keydown', 'KeyA'));
    expect(input.sample().move).toEqual({ x: -1, y: 0 });
  });

  it('ignored keys are forgotten on a blur, like held ones', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'KeyJ'));
    input.ignoreHeld();
    target.dispatchEvent(new Event('blur'));
    target.dispatchEvent(key('keydown', 'KeyJ'));
    expect(input.sample()).toMatchObject({ attack: true });
  });

  it('the shared tracker is made once and handed to every scene', () => {
    const target = new EventTarget();
    const store = new Map<string, unknown>();
    const registry = { get: (k: string) => store.get(k), set: (k: string, v: unknown) => store.set(k, v) };
    const first = sharedKeys(registry, target);
    expect(sharedKeys(registry, target)).toBe(first);
    target.dispatchEvent(key('keydown', 'KeyW'));
    expect(sharedKeys(registry, target).sample().move).toEqual({ x: 0, y: -1 });
  });

  it('R and the middle button stamp; a bound middle click cancels the browser autoscroll, an unbound one does not', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(key('keydown', 'KeyR'));
    expect(input.sample()).toMatchObject({ stampPressed: true });
    const middle = Object.assign(new Event('mousedown', { cancelable: true }), { button: 1 });
    target.dispatchEvent(middle);
    expect(middle.defaultPrevented).toBe(true);
    expect(input.sample()).toMatchObject({ stampPressed: true });
    // The right button is bound too now (partner); the back button (3) is not, so the browser keeps it.
    const back = Object.assign(new Event('mousedown', { cancelable: true }), { button: 3 });
    target.dispatchEvent(back);
    expect(back.defaultPrevented).toBe(false);
  });

  it('the left mouse button attacks; losing focus releases everything', () => {
    const target = new EventTarget();
    const input = new KeyboardInput(target);
    target.dispatchEvent(Object.assign(new Event('mousedown'), { button: 0 }));
    expect(input.sample()).toMatchObject({ attack: true, attackPressed: true });
    target.dispatchEvent(new Event('blur'));
    expect(input.sample()).toMatchObject({ attack: false });
  });
});

describe('feedback table', () => {
  const FIELDS = noteFields(TABLE);

  it('the real table names only known events, presets and strings', () => {
    expect(FIELDS.immuneBounce?.['solution']).toEqual(['answer', 'conveyor', 'guards']);
    expect(FIELDS.stampVoid?.['solution']).toEqual(['answer', 'conveyor', 'guards', 'sleep', 'territory']);
    expect(FIELDS.pieRaised?.['sleepy']).toEqual(['true', 'false']);
    expect(feedbackProblems(FEEDBACK, STRINGS, FIELDS)).toEqual([]);
  });

  it('a templated note is checked for every value its placeholder can take', () => {
    const { ['solution.guards']: _, ...rest } = STRINGS.strings;
    expect(feedbackProblems(FEEDBACK, { ...STRINGS, strings: rest }, FIELDS)).toEqual([
      'immuneBounce: note "solution.guards" is not in content/strings',
    ]);
    expect(feedbackProblems(FEEDBACK, STRINGS, {})).toEqual([
      'immuneBounce: note "solution.{solution}" uses unknown placeholder "{solution}"',
      'refusalSaid: note "refusal.line.{line}" uses unknown placeholder "{line}"',
      'pieRaised: note "pie.raised.{sleepy}" uses unknown placeholder "{sleepy}"',
      'stampVoid: note "stamp_void.{solution}" uses unknown placeholder "{solution}"',
      'bossStage: note "boss_stage.{stage}" uses unknown placeholder "{stage}"',
      'snackStage: note "boss.snack.next_stage.{stage}" uses unknown placeholder "{stage}"',
      'doorLocked: note "door.locked.{lock}" uses unknown placeholder "{lock}"',
      'pickedUp: note "pickup.{itemType}" uses unknown placeholder "{itemType}"',
      'bedRefused: note "bed.refused.{reason}" uses unknown placeholder "{reason}"',
      'sleepInterrupted: note "sleep.woke.{cause}" uses unknown placeholder "{cause}"',
      'dizzyChanged: note "dizzy.{dizzy}" uses unknown placeholder "{dizzy}"',
      'examAnswered: note "exam.answered.{how}" uses unknown placeholder "{how}"',
      'proofStamped: note "exam.stamp.{ok}" uses unknown placeholder "{ok}"',
    ]);
  });

  it('every item but a handbook page has its pickup note; a page is announced by the handbook', () => {
    expect(FIELDS.pickedUp?.['itemType']).toEqual(['coffee', 'meal', 'ors', 'file', 'thanks_card', 'memory']);
    const { ['pickup.ors']: _, ...rest } = STRINGS.strings;
    expect(feedbackProblems(FEEDBACK, { ...STRINGS, strings: rest }, FIELDS)).toEqual([
      'pickedUp: note "pickup.ors" is not in content/strings',
    ]);
    expect(STRINGS.strings['pickup.handbook']).toBeUndefined();
  });

  it('each bed kind a map can place, and a bed waiting for the story, has its refusal line', () => {
    expect(FIELDS.bedRefused?.['reason']).toEqual(['nap', 'sleep', 'story']);
    const { ['bed.refused.sleep']: _, ['bed.refused.story']: __, ...rest } = STRINGS.strings;
    expect(feedbackProblems(FEEDBACK, { ...STRINGS, strings: rest }, FIELDS)).toEqual([
      'bedRefused: note "bed.refused.sleep" is not in content/strings',
      'bedRefused: note "bed.refused.story" is not in content/strings',
    ]);
  });

  it('each boss stage a bossStage event can name has its line', () => {
    expect(FIELDS.bossStage?.['stage']).toEqual(['2', '3']);
    const { ['boss_stage.3']: _, ...rest } = STRINGS.strings;
    expect(feedbackProblems(FEEDBACK, { ...STRINGS, strings: rest }, FIELDS)).toEqual([
      'bossStage: note "boss_stage.3" is not in content/strings',
    ]);
  });

  it('the void stamp needs an explanation for reforming solutions that a bounce never shows', () => {
    const { ['stamp_void.sleep']: _, ...rest } = STRINGS.strings;
    expect(feedbackProblems(FEEDBACK, { ...STRINGS, strings: rest }, FIELDS)).toEqual([
      'stampVoid: note "stamp_void.sleep" is not in content/strings',
    ]);
  });

  it('reports a misspelled event, a missing preset and a missing string', () => {
    const broken = {
      ...FEEDBACK,
      events: { ...FEEDBACK.events, hitt: {}, dispersed: { particles: [{ preset: 'glitter', count: 1 }] }, perfectDodge: { note: 'nope' } },
    } as unknown as FeedbackTable;
    expect(feedbackProblems(broken, STRINGS, FIELDS)).toEqual([
      'dispersed: unknown particle preset "glitter"',
      'perfectDodge: note "nope" is not in content/strings',
      'feedback for unknown event "hitt"',
    ]);
  });

  it('fills note placeholders from the event', () => {
    const e = { type: 'immuneBounce', target: 1, enemy: 'alcohol_barrel', solution: 'conveyor' } as const;
    expect(noteText('solution.{solution}', e, STRINGS)).toBe('非本部門權限：只能等產線處理');
    expect(noteText('solution.{solution}', { ...e, solution: 'nobody' }, STRINGS)).toBeUndefined();
  });
});
