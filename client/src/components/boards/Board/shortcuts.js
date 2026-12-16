/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import { isListArchiveOrTrash } from '../../../utils/record-helpers';
import { BoardMembershipRoles, CardTypes, ListTypes } from '../../../constants/Enums';

export const canCopyCard = (isManager, boardMembership) => {
  if (isManager) {
    return true;
  }

  return !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;
};

export const canCutCard = (boardMembership) =>
  !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;

export const canPasteCard = (boardMembership) =>
  !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;

export const canEditCardName = (boardMembership, list) => {
  if (isListArchiveOrTrash(list)) {
    return false;
  }

  return !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;
};

export const canArchiveCard = (boardMembership, list) => {
  if (list.type === ListTypes.ARCHIVE) {
    return false;
  }

  return !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;
};

export const canUseCardMembers = (boardMembership, list) => {
  if (isListArchiveOrTrash(list)) {
    return false;
  }

  return !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;
};

export const canUseCardLabels = (boardMembership, list) => {
  if (isListArchiveOrTrash(list)) {
    return false;
  }

  return !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;
};

export const canEditCardDueDate = (boardMembership, list, card) => {
  if (isListArchiveOrTrash(list)) {
    return false;
  }

  return (
    card.type === CardTypes.PROJECT &&
    !!boardMembership &&
    boardMembership.role === BoardMembershipRoles.EDITOR
  );
};
