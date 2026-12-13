import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

// Radix handles focus trap, Esc to close and aria wiring.
export default function Modal({ open, onOpenChange, title, description, hideHeader = false, children }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal__overlay" />
        {/* No description → opt out of Radix's aria-describedby warning */}
        <Dialog.Content
          className="modal"
          {...(hideHeader
            ? { 'aria-label': 'RSVP confirmation', 'aria-describedby': undefined }
            : description ? {} : { 'aria-describedby': undefined })}
        >
          {!hideHeader && <Dialog.Title className="modal__title">{title}</Dialog.Title>}
          {!hideHeader && description && <Dialog.Description className="modal__desc">{description}</Dialog.Description>}
          <div className="modal__body">{children}</div>
          <Dialog.Close className="modal__close" aria-label="Close">
            <X aria-hidden="true" size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
