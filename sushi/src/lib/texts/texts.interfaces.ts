import { type Signal } from '@angular/core';
import { type OrderListOption, type OrderListReorderEvent } from '../order-list/order-list.interfaces';
import { type PaginationState } from '../pagination/pagination.interfaces';
import { type ToastDismissLabel } from '../toast/toast.interfaces';

/*
 * Formatters are declared as methods so a component with a narrower item type,
 * such as `OrderList<MyItem>`, still accepts a formatter for its own items.
 */

/** Default texts of every Sushi component, grouped by component. */
export interface SushiTexts {
  readonly autocomplete: {
    readonly placeholder: string;
    readonly emptyMessage: string;
    readonly loadingMessage: string;
    suggestionsMessage(count: number): string;
  };
  readonly breadcrumb: {
    readonly ariaLabel: string;
  };
  readonly chip: {
    removeLabel(label: string | null): string;
  };
  readonly code: {
    readonly buttonAriaLabel: string;
    readonly copiedAriaLabel: string;
  };
  readonly colorPicker: {
    readonly ariaLabel: string;
    readonly hexLabel: string;
    readonly presetsLabel: string;
    readonly customLabel: string;
    readonly invalidMessage: string;
    currentColorMessage(color: string): string;
  };
  readonly dataView: {
    readonly layoutLabel: string;
    readonly listLabel: string;
    readonly gridLabel: string;
    readonly loadMoreLabel: string;
    readonly emptyMessage: string;
    readonly loadingMessage: string;
  };
  readonly dialog: {
    readonly closeLabel: string;
  };
  readonly drawer: {
    readonly ariaLabel: string;
    readonly closeLabel: string;
  };
  readonly fileDrop: {
    readonly label: string;
    readonly description: string;
    readonly chooseLabel: string;
    readonly replaceLabel: string;
    readonly clearLabel: string;
    readonly rejectionLabel: string;
    readonly selectedFilesLabel: string;
    readonly emptyMessage: string;
    selectionMessage(count: number): string;
    removeLabel(file: File): string;
  };
  readonly gallery: {
    readonly ariaLabel: string;
    readonly thumbnailLabel: string;
    readonly previousLabel: string;
    readonly nextLabel: string;
    readonly emptyLabel: string;
  };
  readonly inputNumber: {
    readonly incrementLabel: string;
    readonly decrementLabel: string;
  };
  readonly inputOtp: {
    readonly ariaLabel: string;
  };
  readonly lightbox: {
    readonly ariaLabel: string;
    readonly closeLabel: string;
    readonly zoomLabel: string;
    readonly previousLabel: string;
    readonly nextLabel: string;
    readonly errorMessage: string;
  };
  readonly listbox: {
    readonly filterLabel: string;
    readonly filterPlaceholder: string;
    readonly selectAllLabel: string;
    readonly clearAllLabel: string;
    readonly emptyMessage: string;
    readonly emptyFilterMessage: string;
    readonly loadingMessage: string;
  };
  readonly multiSelect: {
    readonly placeholder: string;
    readonly clearLabel: string;
    readonly selectAllLabel: string;
    readonly emptyMessage: string;
    readonly loadingMessage: string;
    selectionMessage(count: number): string;
  };
  readonly navbar: {
    readonly ariaLabel: string;
    readonly toggleLabel: string;
  };
  readonly orderList: {
    readonly moveUpLabel: string;
    readonly moveDownLabel: string;
    readonly moveToTopLabel: string;
    readonly moveToBottomLabel: string;
    readonly emptyMessage: string;
    readonly instructionsMessage: string;
    reorderLabel(item: OrderListOption): string;
    movedMessage(event: OrderListReorderEvent, count: number): string;
  };
  readonly pagination: {
    readonly ariaLabel: string;
    readonly firstLabel: string;
    readonly previousLabel: string;
    readonly nextLabel: string;
    readonly lastLabel: string;
    readonly pageInputLabel: string;
    readonly pageSizeLabel: string;
    pageLabel(page: number): string;
    reportMessage(state: PaginationState): string;
  };
  readonly popover: {
    readonly closeLabel: string;
  };
  readonly select: {
    readonly placeholder: string;
    readonly clearLabel: string;
    readonly filterLabel: string;
    readonly filterPlaceholder: string;
    readonly emptyMessage: string;
    readonly emptyFilterMessage: string;
    readonly loadingMessage: string;
  };
  readonly sidebar: {
    readonly ariaLabel: string;
  };
  readonly table: {
    readonly emptyMessage: string;
    readonly loadingMessage: string;
  };
  readonly tabs: {
    readonly ariaLabel: string;
  };
  readonly toast: {
    readonly ariaLabel: string;
    readonly dismissLabel: ToastDismissLabel;
  };
  readonly toggleButton: {
    readonly onLabel: string;
    readonly offLabel: string;
  };
}

/** Texts an application replaces. Every group and every text is optional; the rest keeps the English default. */
export type SushiTextsOverride = { readonly [G in keyof SushiTexts]?: Partial<SushiTexts[G]> };

/** Source of replacement texts: a fixed object, or a signal that changes with the application language. */
export type SushiTextsSource = SushiTextsOverride | Signal<SushiTextsOverride>;
