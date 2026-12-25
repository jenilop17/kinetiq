import type { LeadContext } from '../config';
import { Modal } from './ui/Modal';
import { CloseIcon } from './ui/Icons';
import { LeadBrandStrip, LeadForm } from './LeadForm';

type LeadModalProps = {
  context: LeadContext | null;
  onClose: () => void;
};

/** Modal wrapper around the shared LeadForm. Used from every page via LeadProvider. */
export function LeadModal({ context, onClose }: LeadModalProps) {
  return (
    <Modal open onClose={onClose} labelledBy="lead-title" className="lead-modal">
      <div className="lead-glow" aria-hidden="true" />

      <div className="lead-topbar">
        <LeadBrandStrip />
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close enquiry form">
          <CloseIcon />
        </button>
      </div>

      <LeadForm context={context} onClose={onClose} variant="modal" idPrefix="lead" />
    </Modal>
  );
}
