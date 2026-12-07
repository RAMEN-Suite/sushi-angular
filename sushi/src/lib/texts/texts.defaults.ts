import { type OrderListOption, type OrderListReorderEvent } from '../order-list/order-list.interfaces';
import { type PaginationState } from '../pagination/pagination.interfaces';
import { type ToastTemplateValue } from '../toast/toast.interfaces';
import { type SushiTexts } from './texts.interfaces';

/** English texts used where neither an input nor `provideSushiTexts` sets a text. */
export const SUSHI_DEFAULT_TEXTS: SushiTexts = {
  autocomplete: {
    placeholder: 'Search',
    emptyMessage: 'No suggestions found',
    loadingMessage: 'Loading suggestions',
    suggestionsMessage: (count: number): string => `${count} ${count === 1 ? 'suggestion' : 'suggestions'} available.`,
  },
  breadcrumb: {
    ariaLabel: 'Breadcrumb',
  },
  chip: {
    removeLabel: (label: string | null): string => (label ? `Remove ${label}` : 'Remove chip'),
  },
  code: {
    buttonAriaLabel: 'Copy code',
    copiedAriaLabel: 'Code copied',
  },
  colorPicker: {
    ariaLabel: 'Choose color',
    hexLabel: 'Hex color value',
    presetsLabel: 'Preset colors',
    customLabel: 'Custom',
    invalidMessage: 'Enter a valid six-digit hex color, for example #3b82f6.',
    currentColorMessage: (color: string): string => `Current color ${color}`,
  },
  dataView: {
    layoutLabel: 'Layout',
    listLabel: 'List',
    gridLabel: 'Grid',
    loadMoreLabel: 'Load more',
    emptyMessage: 'No items found',
    loadingMessage: 'Loading items',
  },
  dialog: {
    closeLabel: 'Close',
  },
  drawer: {
    ariaLabel: 'Drawer',
    closeLabel: 'Close drawer',
  },
  fileDrop: {
    label: 'Drop files here',
    description: 'or choose them from your device',
    chooseLabel: 'Choose files',
    replaceLabel: 'Choose other files',
    clearLabel: 'Clear',
    rejectionLabel: 'File type not accepted',
    selectedFilesLabel: 'Selected files',
    emptyMessage: 'No files selected',
    selectionMessage: (count: number): string => `${count} ${count === 1 ? 'file selected' : 'files selected'}`,
    removeLabel: (file: File): string => `Remove ${file.name}`,
  },
  gallery: {
    ariaLabel: 'Image gallery',
    thumbnailLabel: 'Choose image',
    previousLabel: 'Previous image',
    nextLabel: 'Next image',
    emptyLabel: 'No images available',
  },
  inputNumber: {
    incrementLabel: 'Increase',
    decrementLabel: 'Decrease',
  },
  inputOtp: {
    ariaLabel: 'One-time password',
  },
  lightbox: {
    ariaLabel: 'Image viewer',
    closeLabel: 'Close',
    zoomLabel: 'Zoom',
    previousLabel: 'Previous image',
    nextLabel: 'Next image',
    errorMessage: 'The image cannot be loaded',
  },
  listbox: {
    filterLabel: 'Filter options',
    filterPlaceholder: 'Filter options',
    selectAllLabel: 'Select all',
    clearAllLabel: 'Clear all',
    emptyMessage: 'No options available',
    emptyFilterMessage: 'No matching options',
    loadingMessage: 'Loading more options',
  },
  multiSelect: {
    placeholder: 'Select options',
    clearLabel: 'Clear selection',
    selectAllLabel: 'Select all',
    emptyMessage: 'No options available',
    loadingMessage: 'Loading options',
    selectionMessage: (count: number): string => `${count} ${count === 1 ? 'option selected' : 'options selected'}`,
  },
  navbar: {
    ariaLabel: 'Primary navigation',
    toggleLabel: 'Toggle navigation',
  },
  orderList: {
    moveUpLabel: 'Move up',
    moveDownLabel: 'Move down',
    moveToTopLabel: 'Move to top',
    moveToBottomLabel: 'Move to bottom',
    emptyMessage: 'No items available',
    instructionsMessage:
      'Click the handle for move actions. Alt (Option on Mac) + Up/Down moves one position; add Shift to move to the start/end.',
    reorderLabel: (item: OrderListOption): string => `Reorder ${item.label}`,
    movedMessage: (event: OrderListReorderEvent, count: number): string =>
      `Moved ${event.item.label} to position ${event.currentIndex + 1} of ${count}`,
  },
  pagination: {
    ariaLabel: 'Pagination',
    firstLabel: 'First page',
    previousLabel: 'Previous page',
    nextLabel: 'Next page',
    lastLabel: 'Last page',
    pageInputLabel: 'Edit current page',
    pageSizeLabel: 'Items per page',
    pageLabel: (page: number): string => `Page ${page}`,
    reportMessage: (state: PaginationState): string => `${state.firstItem}–${state.lastItem} of ${state.totalItems}`,
  },
  popover: {
    closeLabel: 'Close',
  },
  select: {
    placeholder: 'Select an option',
    clearLabel: 'Clear selection',
    filterLabel: 'Filter options',
    filterPlaceholder: 'Filter options',
    emptyMessage: 'No options available',
    emptyFilterMessage: 'No matching options',
    loadingMessage: 'Loading options',
  },
  sidebar: {
    ariaLabel: 'Application sidebar',
  },
  table: {
    emptyMessage: 'No records found',
    loadingMessage: 'Loading records',
  },
  tabs: {
    ariaLabel: 'Tabs',
  },
  toast: {
    ariaLabel: 'Notifications',
    dismissLabel: (toast: ToastTemplateValue): string => `Dismiss ${toast.message}`,
  },
  toggleButton: {
    onLabel: 'On',
    offLabel: 'Off',
  },
};
