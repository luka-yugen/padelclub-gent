// What this is: the "Choose an hour" part of the booking form. The court's coming hours are grouped per
// day, under the day's name, with several hours side by side: one radio button per hour, with its start
// and whether it is Available or Booked. A booked hour stays in the list, so the player sees it exists, but it
// cannot be chosen, and it says "Booked" in words (not only in a colour).
//
// Why per day: in our first test (docs/test-report.md) the hours stood one under the other, and on a
// phone the player scrolled about five screens past them to reach the name field.
import { FieldError } from '@/components/site/FieldError'
import { placesLabel } from '@/lib/format'
import { cn } from '@/lib/utils'

// One court hour as the form needs it: worked out on the court's page, from the slot and its bookings.
export type SlotChoice = {
  id: number
  // "Friday 4 December" and "20:00", in Brussels time (src/lib/format.ts).
  day: string
  hour: string
  placesLeft: number
}

/** The hours in groups of one day each, in the order they come: [["Friday 4 December", [...]], ...]. */
export function groupByDay(slots: SlotChoice[]): [string, SlotChoice[]][] {
  const days = new Map<string, SlotChoice[]>()
  for (const slot of slots) days.set(slot.day, [...(days.get(slot.day) ?? []), slot])
  return [...days]
}

type SlotPickerProps = {
  slots: SlotChoice[]
  // The slot chosen before the form came back with a problem, so the choice is kept.
  selected?: string
  error?: string
  // Called with the hour's id when the player chooses it, so the form can repeat it above its button.
  onChoose?: (id: string) => void
}

// How many days show at once; the later ones are behind "Show later days".
const DAYS_SHOWN = 7

export function SlotPicker({ slots, selected, error, onChoose }: SlotPickerProps) {
  const days = groupByDay(slots)
  const soon = days.slice(0, DAYS_SHOWN)
  const later = days.slice(DAYS_SHOWN)

  // One day: its name, then its hours side by side.
  const dayGroup = ([day, hours]: [string, SlotChoice[]]) => (
    <div key={day} className="grid gap-2">
      <p className="font-semibold" aria-hidden="true">{day}</p>
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {hours.map((slot) => {
          const full = slot.placesLeft <= 0
          return (
            <li key={slot.id} className="grid">
              <label
                className={cn(
                  'flex min-h-11 cursor-pointer items-center gap-2 rounded-control border-[1.5px] border-ink bg-canvas px-3 py-2',
                  // The chosen hour: a thicker frame and a mint wash, besides the filled radio button.
                  'has-checked:border-2 has-checked:bg-mint-wash',
                  // The keyboard is on this hour: the whole card gets the focus ring.
                  'has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus has-focus-visible:outline-solid',
                  error && 'border-2 bg-error-wash',
                  // A booked hour: quieter than the free ones (dashed frame, grey text), and "Booked" in words.
                  'has-disabled:cursor-not-allowed has-disabled:border-dashed has-disabled:bg-canvas has-disabled:text-ink-soft',
                )}
              >
                <input
                  type="radio"
                  name="timeSlot"
                  value={slot.id}
                  className="size-5 shrink-0 accent-ink"
                  defaultChecked={selected === String(slot.id)}
                  disabled={full}
                  onChange={() => onChoose?.(String(slot.id))}
                  required
                />
                <span className="grid leading-tight">
                  {/* The day is read out with each hour, so a screen reader hears "Friday 4 December, 20:00, Available". */}
                  <span className="font-semibold"><span className="sr-only">{day}, </span>{slot.hour}</span>
                  <span className={full ? 'text-sm font-semibold' : 'text-sm text-ink-soft'}>{placesLabel(slot.placesLeft)}</span>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )

  return (
    // id="timeSlot": the error box's link to this group. It scrolls to the group with "Choose a time" at
    // the top (scroll-mt-6 keeps a little space above it). tabIndex -1 lets the link move the keyboard
    // focus onto the group (Tab never stops on it); the next Tab then reaches the first open slot.
    <fieldset id="timeSlot" tabIndex={-1} aria-describedby={error ? 'timeSlot-error' : undefined} className="grid min-w-0 scroll-mt-6 gap-3">
      <legend className="mb-3 text-base font-semibold">
        Choose an hour <span className="font-normal text-ink-soft">(required)</span>
      </legend>
      {error && <FieldError id="timeSlot-error">{error}</FieldError>}
      <div className="grid gap-4">{soon.map(dayGroup)}</div>
      {later.length > 0 && (
        // The second week folds away, so the name field is close to the hours on a phone. It opens by
        // itself when the hour chosen before a problem is in it.
        <details open={later.some(([, hours]) => hours.some((slot) => selected === String(slot.id)))} className="grid gap-4">
          <summary className="flex min-h-11 w-fit cursor-pointer items-center font-semibold text-link underline underline-offset-4">
            Show later days ({later.length})
          </summary>
          <div className="mt-3 grid gap-4">{later.map(dayGroup)}</div>
        </details>
      )}
    </fieldset>
  )
}
