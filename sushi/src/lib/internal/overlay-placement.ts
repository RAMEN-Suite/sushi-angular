import { type ConnectedPosition } from '@angular/cdk/overlay';

export type OverlayPlacement = 'top' | 'right' | 'bottom' | 'left';

const POSITIONS: Record<OverlayPlacement, ConnectedPosition> = {
  top: { originX: 'center', originY: 'top', overlayX: 'center', overlayY: 'bottom', offsetY: -1 },
  right: { originX: 'end', originY: 'center', overlayX: 'start', overlayY: 'center', offsetX: 1 },
  bottom: { originX: 'center', originY: 'bottom', overlayX: 'center', overlayY: 'top', offsetY: 1 },
  left: { originX: 'start', originY: 'center', overlayX: 'end', overlayY: 'center', offsetX: -1 },
};

export const OPPOSITE_PLACEMENT: Record<OverlayPlacement, OverlayPlacement> = {
  top: 'bottom',
  right: 'left',
  bottom: 'top',
  left: 'right',
};

/** Places the overlay on one side of its origin, `offset` pixels away. */
export function placementPosition(placement: OverlayPlacement, offset: number): ConnectedPosition {
  const position: ConnectedPosition = POSITIONS[placement];
  return {
    ...position,
    offsetX: position.offsetX ? Math.sign(position.offsetX) * offset : undefined,
    offsetY: position.offsetY ? Math.sign(position.offsetY) * offset : undefined,
  };
}

/** Reads back the side of the origin that a position applied by the CDK places the overlay on. */
export function resolvePlacement(position: ConnectedPosition): OverlayPlacement {
  if (position.overlayY === 'bottom') return 'top';
  if (position.overlayY === 'top') return 'bottom';
  if (position.overlayX === 'start') return 'right';
  return 'left';
}
