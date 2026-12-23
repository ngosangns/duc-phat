------------------------------ MODULE PageWalk ------------------------------
(* "Next" in an edition whose pages group several sidebar rows
   (web/src/reading.ts). Rows are in outline order; RowPage[r] is the page row
   r opens, and two rows of one page need not be neighbours.

   STEP = "rows"  : old design, open the page of the next row that differs
                    from the current one (current = first row of the page).
   STEP = "pages" : walk the edition's own pages.                            *)
EXTENDS Naturals, Sequences

CONSTANT STEP

RowPage == <<1, 2, 1, 3, 4, 3, 5>>
Rows == 1..Len(RowPage)
Pages == {RowPage[r] : r \in Rows}
Last == 5

VARIABLES page, seen, looped
vars == <<page, seen, looped>>

Min(S) == CHOOSE x \in S : \A y \in S : x <= y
CurrentRow == Min({r \in Rows : RowPage[r] = page})
Later == {r \in Rows : r > CurrentRow /\ RowPage[r] # page}

HasNext == IF STEP = "rows" THEN Later # {} ELSE page < Last
NextPage == IF STEP = "rows" THEN RowPage[Min(Later)] ELSE page + 1

Init == page = 1 /\ seen = {1} /\ looped = FALSE

Forward == /\ HasNext
           /\ ~looped
           /\ page' = NextPage
           /\ looped' = (NextPage \in seen)
           /\ seen' = seen \cup {NextPage}

Done == (~HasNext \/ looped) /\ UNCHANGED vars

Spec == Init /\ [][Forward \/ Done]_vars

NeverRevisits == ~looped
StopsOnlyAtTheEnd == ~HasNext => seen = Pages
=============================================================================
