----------------------------- MODULE SavedPlace -----------------------------
(* The saved reading place while pages are opened asynchronously
   (web/src/pages/reader.tsx, web/src/session.ts). A view is a sutta, either
   its text or its commentary placeholder. Opening a view takes time; the old
   text stays on screen until the new one is rendered. Scrolling is saved by a
   delayed timer.

   FIXED = FALSE : old design. A new view took over the session at once, the
                   commentary placeholder included, and nothing saved first.
   FIXED = TRUE  : the old text keeps the session until it is replaced, is
                   saved then, and the placeholder has no session.           *)
EXTENDS Naturals

CONSTANT FIXED

Suttas == {"a", "b"}
Paras == 0..2
None == [sutta |-> "none", ready |-> FALSE]

VARIABLES screen,   \* what is rendered: [sutta, note]
          at,       \* paragraph at the top of the screen
          wanted,   \* view being loaded (= screen when idle)
          session,  \* who the next save is written to
          saved,    \* stored paragraph per sutta
          truth     \* last paragraph the reader really was at, per sutta
vars == <<screen, at, wanted, session, saved, truth>>

Views == [sutta : Suttas, note : BOOLEAN]

Init == /\ screen = [sutta |-> "a", note |-> FALSE]
        /\ wanted = screen
        /\ at = 0
        /\ session = [sutta |-> "a", ready |-> TRUE]
        /\ saved = [s \in Suttas |-> 0]
        /\ truth = saved

Store == IF session.ready THEN [saved EXCEPT ![session.sutta] = at] ELSE saved

Scroll(p) == /\ ~screen.note
             /\ at' = p
             /\ truth' = [truth EXCEPT ![screen.sutta] = p]
             /\ UNCHANGED <<screen, wanted, session, saved>>

Timer == /\ saved' = Store
         /\ UNCHANGED <<screen, at, wanted, session, truth>>

Open(v) == /\ v # wanted
           /\ wanted' = v
           /\ session' = IF FIXED THEN session
                         ELSE [sutta |-> v.sutta, ready |-> FALSE]
           /\ UNCHANGED <<screen, at, saved, truth>>

\* In the fixed design the page being left is saved as its text is replaced.
Render == /\ wanted # screen
          /\ screen' = wanted
          /\ saved' = IF FIXED THEN Store ELSE saved
          \* the placeholder is one screen long, a text restores its place
          /\ at' = IF wanted.note THEN 0 ELSE saved'[wanted.sutta]
          /\ session' = IF FIXED /\ wanted.note THEN None
                        ELSE [sutta |-> wanted.sutta, ready |-> TRUE]
          \* what the reader sees now is where they are in this sutta
          /\ truth' = IF wanted.note THEN truth
                      ELSE [truth EXCEPT ![wanted.sutta] = saved'[wanted.sutta]]
          /\ UNCHANGED wanted

Next == \/ \E p \in Paras : Scroll(p)
        \/ Timer
        \/ \E v \in Views : Open(v)
        \/ Render

Spec == Init /\ [][Next]_vars

\* Once a text is off the screen, its stored place is where the reader left it.
PlaceKept == \A s \in Suttas :
    (screen = wanted /\ (screen.note \/ screen.sutta # s)) => saved[s] = truth[s]
=============================================================================
