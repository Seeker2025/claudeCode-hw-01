import { useEffect, useRef } from 'react'
import styled, { keyframes } from 'styled-components'

// True if the event hit the ::backdrop: its target is the <dialog>, but the
// point lies outside the dialog's border box.
function isOutsideBox(event) {
  const dialog = event.currentTarget
  if (event.target !== dialog) return false
  const { left, right, top, bottom } = dialog.getBoundingClientRect()
  const { clientX: x, clientY: y } = event
  return x < left || x >= right || y < top || y >= bottom
}

// Generic modal on top of the native <dialog>. showModal() gives a focus
// trap, an inert page behind it and the ::backdrop; this component adds
// close on Esc / backdrop click, scroll lock and focus return.
function Modal({ open, onClose, labelledBy, children }) {
  const dialogRef = useRef(null)
  const pressedOutside = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    const returnFocusTo = document.activeElement
    const root = document.documentElement
    const prevOverflow = root.style.overflow

    if (!dialog.open) dialog.showModal()
    dialog.focus()
    root.style.overflow = 'hidden'

    return () => {
      if (dialog.open) dialog.close()
      root.style.overflow = prevOverflow
      if (returnFocusTo instanceof HTMLElement && returnFocusTo.isConnected) {
        returnFocusTo.focus()
      }
    }
  }, [open])

  function handleCancel(event) {
    // Esc: let React state close the dialog, not the browser.
    event.preventDefault()
    onClose()
  }

  function handleNativeClose() {
    // The browser may still close the dialog by itself (e.g. a repeated Esc).
    if (open) onClose()
  }

  // Close only if the press and the release were both outside the box. The
  // target alone can't tell: the <dialog> is also the target for its border
  // and scrollbar, and for a press on the backdrop released inside the box.
  function handlePointerDown(event) {
    pressedOutside.current = isOutsideBox(event)
  }

  function handleClick(event) {
    // A click carries the coordinates of the release.
    if (pressedOutside.current && isOutsideBox(event)) onClose()
    pressedOutside.current = false
  }

  return (
    <Dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      tabIndex={-1}
      onCancel={handleCancel}
      onClose={handleNativeClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
    >
      {open && (
        <Panel>
          <CloseButton
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </CloseButton>
          {children}
        </Panel>
      )}
    </Dialog>
  )
}

export default Modal

const appear = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
`

const Dialog = styled.dialog`
  width: min(480px, calc(100vw - 32px));
  max-height: calc(100dvh - 32px);
  padding: 0;
  overflow: auto;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: ${({ theme }) => theme.shadow};

  &[open] {
    animation: ${appear} 0.15s ease-out;
  }

  &::backdrop {
    background: ${({ theme }) => theme.colors.backdrop};
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    &[open] {
      animation: none;
    }
  }
`

const Panel = styled.div`
  position: relative;
  padding: 24px;
`

const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: 22px;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.bg};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`
