/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import { BoardMembershipRoles, CardTypes, ListTypes } from '../../../constants/Enums';
import {
  canArchiveCard,
  canCopyCard,
  canCutCard,
  canEditCardDueDate,
  canEditCardName,
  canPasteCard,
  canUseCardLabels,
  canUseCardMembers,
} from './shortcuts';

const editorMembership = {
  role: BoardMembershipRoles.EDITOR,
};

const viewerMembership = {
  role: BoardMembershipRoles.VIEWER,
};

const activeList = {
  type: ListTypes.ACTIVE,
};

const archiveList = {
  type: ListTypes.ARCHIVE,
};

const trashList = {
  type: ListTypes.TRASH,
};

const projectCard = {
  type: CardTypes.PROJECT,
};

const storyCard = {
  type: CardTypes.STORY,
};

describe('canCopyCard', () => {
  test('returns true for a project manager even without board membership', () => {
    expect(canCopyCard(true, null)).toBeTruthy();
  });

  test('returns true for an editor', () => {
    expect(canCopyCard(false, editorMembership)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canCopyCard(false, viewerMembership)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canCopyCard(false, null)).toBeFalsy();
  });
});

describe('canCutCard', () => {
  test('returns true for an editor', () => {
    expect(canCutCard(editorMembership)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canCutCard(viewerMembership)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canCutCard(null)).toBeFalsy();
  });
});

describe('canPasteCard', () => {
  test('returns true for an editor', () => {
    expect(canPasteCard(editorMembership)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canPasteCard(viewerMembership)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canPasteCard(null)).toBeFalsy();
  });
});

describe('canEditCardName', () => {
  test('returns true for an editor in a regular list', () => {
    expect(canEditCardName(editorMembership, activeList)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canEditCardName(viewerMembership, activeList)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canEditCardName(null, activeList)).toBeFalsy();
  });

  test('returns false in the archive list', () => {
    expect(canEditCardName(editorMembership, archiveList)).toBeFalsy();
  });

  test('returns false in the trash list', () => {
    expect(canEditCardName(editorMembership, trashList)).toBeFalsy();
  });
});

describe('canArchiveCard', () => {
  test('returns true for an editor in a regular list', () => {
    expect(canArchiveCard(editorMembership, activeList)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canArchiveCard(viewerMembership, activeList)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canArchiveCard(null, activeList)).toBeFalsy();
  });

  test('returns false in the archive list', () => {
    expect(canArchiveCard(editorMembership, archiveList)).toBeFalsy();
  });
});

describe('canUseCardMembers', () => {
  test('returns true for an editor in a regular list', () => {
    expect(canUseCardMembers(editorMembership, activeList)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canUseCardMembers(viewerMembership, activeList)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canUseCardMembers(null, activeList)).toBeFalsy();
  });

  test('returns false in the archive list', () => {
    expect(canUseCardMembers(editorMembership, archiveList)).toBeFalsy();
  });

  test('returns false in the trash list', () => {
    expect(canUseCardMembers(editorMembership, trashList)).toBeFalsy();
  });
});

describe('canUseCardLabels', () => {
  test('returns true for an editor in a regular list', () => {
    expect(canUseCardLabels(editorMembership, activeList)).toBeTruthy();
  });

  test('returns false for a viewer', () => {
    expect(canUseCardLabels(viewerMembership, activeList)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canUseCardLabels(null, activeList)).toBeFalsy();
  });

  test('returns false in the archive list', () => {
    expect(canUseCardLabels(editorMembership, archiveList)).toBeFalsy();
  });

  test('returns false in the trash list', () => {
    expect(canUseCardLabels(editorMembership, trashList)).toBeFalsy();
  });
});

describe('canEditCardDueDate', () => {
  test('returns true for an editor and a project card in a regular list', () => {
    expect(canEditCardDueDate(editorMembership, activeList, projectCard)).toBeTruthy();
  });

  test('returns false for a non-project card', () => {
    expect(canEditCardDueDate(editorMembership, activeList, storyCard)).toBeFalsy();
  });

  test('returns false for a viewer', () => {
    expect(canEditCardDueDate(viewerMembership, activeList, projectCard)).toBeFalsy();
  });

  test('returns false without board membership', () => {
    expect(canEditCardDueDate(null, activeList, projectCard)).toBeFalsy();
  });

  test('returns false in the archive list', () => {
    expect(canEditCardDueDate(editorMembership, archiveList, projectCard)).toBeFalsy();
  });

  test('returns false in the trash list', () => {
    expect(canEditCardDueDate(editorMembership, trashList, projectCard)).toBeFalsy();
  });
});
