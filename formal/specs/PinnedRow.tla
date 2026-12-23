------------------------------ MODULE PinnedRow -----------------------------
(* Which sidebar row is current (web/src/pin.ts, web/src/reading.ts). One page
   of an edition can carry several rows, and an edition may lack a row.

   PIN = FALSE : old design, the first row linking to the page is current.
   PIN = TRUE  : the picked row wins while it links to the open page.        *)
EXTENDS Naturals

CONSTANT PIN

Rows == 1..4
Editions == {"new", "pali"}
\* "new" has one page per row; "pali" groups rows 1-3 and lacks row 4.
Page(e, r) == IF e = "new" THEN r ELSE IF r <= 3 THEN 1 ELSE 0

VARIABLES edition, page, pinned, picked
vars == <<edition, page, pinned, picked>>

Linked(e, p) == {r \in Rows : Page(e, r) = p}
Min(S) == CHOOSE x \in S : \A y \in S : x <= y
Current == IF PIN /\ pinned \in Linked(edition, page) THEN pinned
           ELSE Min(Linked(edition, page))

Init == edition = "new" /\ page = 1 /\ pinned = 0 /\ picked = 0

Pick(r) == /\ Page(edition, r) # 0
           /\ page' = Page(edition, r)
           /\ pinned' = r
           /\ picked' = r
           /\ UNCHANGED edition

Switch(e) == /\ e # edition
             /\ Page(e, Current) # 0
             /\ edition' = e
             /\ page' = Page(e, Current)
             /\ pinned' = Current
             /\ UNCHANGED picked

Next == (\E r \in Rows : Pick(r)) \/ (\E e \in Editions : Switch(e))

Spec == Init /\ [][Next]_vars

PickedRowStaysCurrent == picked # 0 => Current = picked
=============================================================================
