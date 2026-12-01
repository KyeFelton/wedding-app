import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

// Radix handles focus trap, Esc to close and aria wiring.
export default function Modal({ open, onOpenChange, title, description, children }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal__overlay" />
        {/* No description → opt out of Radix's aria-describedby warning */}
        <Dialog.Content className="modal" {...(description ? {} : { 'aria-describedby': undefined })}>
          <Dialog.Title className="modal__title">{title}</Dialog.Title>
          {description && <Dialog.Description className="modal__desc">{description}</Dialog.Description>}
          <div className="modal__body">{children}</div>
          <Dialog.Close className="modal__close" aria-label="Close">
            <X aria-hidden="true" size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
