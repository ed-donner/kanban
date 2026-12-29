"use client";

import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import { useReducer, useState } from "react";
import { boardReducer, type Card, type CardPosition, type Member } from "@/lib/board";
import { seedColumns, seedMembers } from "@/lib/seed";
import { Avatar } from "./Avatar";
import { Column } from "./Column";
import { ConfirmDialog } from "./ConfirmDialog";
import { EditCardDialog } from "./EditCardDialog";
import { TeamDialog } from "./TeamDialog";

type Move = { from: CardPosition; to: CardPosition };

export function Board() {
  const [columns, dispatch] = useReducer(boardReducer, seedColumns);
  const [members, setMembers] = useState(seedMembers);
  const [teamOpen, setTeamOpen] = useState(false);
  const [memberToRemove, setMemberToRemove] = useState<Member | null>(null);
  const [cardToEdit, setCardToEdit] = useState<Card | null>(null);
  const [cardToDelete, setCardToDelete] = useState<Card | null>(null);
  const [moveToConfirm, setMoveToConfirm] = useState<Move | null>(null);

  function handleDragEnd({ source, destination }: DropResult) {
    if (!destination) return;
    const from = { columnId: source.droppableId, index: source.index };
    const to = { columnId: destination.droppableId, index: destination.index };
    dispatch({ type: "moveCard", from, to });
    if (from.columnId !== to.columnId) setMoveToConfirm({ from, to });
  }

  // The card is already in its new column while the move is being confirmed.
  function cancelMove({ from, to }: Move) {
    dispatch({ type: "moveCard", from: to, to: from });
    setMoveToConfirm(null);
  }

  function removeMember({ id }: Member) {
    setMembers(members.filter((member) => member.id !== id));
    dispatch({ type: "unassignMember", memberId: id });
    setMemberToRemove(null);
  }

  const findColumn = (id: string) => columns.find((column) => column.id === id)!;

  return (
    <main className="flex min-h-dvh flex-col">
      <header className="flex items-start justify-between gap-4 px-5 pt-8 pb-6 sm:px-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Product Launch</h1>
          <div className="mt-3 h-1 w-12 rounded-full bg-accent" />
        </div>
        <button
          type="button"
          onClick={() => setTeamOpen(true)}
          className="flex h-10 items-center gap-3 rounded-full border border-navy/10 bg-white px-4 text-sm font-medium shadow-sm sm:pl-1.5 shadow-navy/5 transition hover:border-primary/40 hover:shadow-md"
        >
          <span className="hidden gap-1 sm:flex">
            {members.slice(0, 4).map((member) => (
              <Avatar key={member.id} name={member.name} />
            ))}
          </span>
          Team
        </button>
      </header>
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex flex-1 gap-4 overflow-x-auto px-5 pt-1 pb-8 sm:px-8">
          {columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              members={members}
              dispatch={dispatch}
              onEditCard={setCardToEdit}
              onDeleteCard={setCardToDelete}
            />
          ))}
        </div>
      </DragDropContext>
      {teamOpen && (
        <TeamDialog
          members={members}
          onAdd={(member) => setMembers([...members, member])}
          onRemove={setMemberToRemove}
          onClose={() => setTeamOpen(false)}
        />
      )}
      {memberToRemove && (
        <ConfirmDialog
          title="Remove team member?"
          confirmLabel="Remove"
          onCancel={() => setMemberToRemove(null)}
          onConfirm={() => removeMember(memberToRemove)}
        >
          <strong>{memberToRemove.name}</strong> will be removed from the team and unassigned from
          their cards.
        </ConfirmDialog>
      )}
      {cardToEdit && (
        <EditCardDialog
          card={cardToEdit}
          onSave={(changes) => dispatch({ type: "updateCard", cardId: cardToEdit.id, changes })}
          onClose={() => setCardToEdit(null)}
        />
      )}
      {cardToDelete && (
        <ConfirmDialog
          title="Delete card?"
          confirmLabel="Delete"
          onCancel={() => setCardToDelete(null)}
          onConfirm={() => {
            dispatch({ type: "deleteCard", cardId: cardToDelete.id });
            setCardToDelete(null);
          }}
        >
          <strong>{cardToDelete.title}</strong> will be permanently deleted.
        </ConfirmDialog>
      )}
      {moveToConfirm && (
        <ConfirmDialog
          title="Move card?"
          confirmLabel="Move"
          onCancel={() => cancelMove(moveToConfirm)}
          onConfirm={() => setMoveToConfirm(null)}
        >
          <strong>{findColumn(moveToConfirm.to.columnId).cards[moveToConfirm.to.index].title}</strong>{" "}
          will move from <strong>{findColumn(moveToConfirm.from.columnId).title}</strong> to{" "}
          <strong>{findColumn(moveToConfirm.to.columnId).title}</strong>.
        </ConfirmDialog>
      )}
    </main>
  );
}
