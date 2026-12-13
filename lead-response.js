/* NEXORA local enquiry-response prototype. No network requests, AI API, or storage. */
function buildLeadResponseDraft(input) {
  const name = String(input.customerName || '').trim().slice(0, 80) || 'there';
  const message = String(input.message || '').trim().slice(0, 1200);
  if (!message) throw new Error('Enter a short customer enquiry before generating a draft.');
  const topics = {
    product: 'product information',
    availability: 'product availability',
    shipping: 'shipping and delivery',
    automation: 'AI automation services',
    pricing: 'pricing and quotation',
    other: 'your enquiry'
  };
  const guidance = {
    product: 'We are reviewing the product details and will only confirm specifications after they have been checked.',
    availability: 'Our catalogue is still under review, so we cannot confirm live stock or reserve an item at this stage.',
    shipping: 'Delivery options and timelines have not yet been confirmed. We will not promise a delivery date until the route and fulfilment details are checked.',
    automation: 'We first review the current workflow, required integrations and data-safety needs. We will distinguish a tested capability from a demonstration before proposing a solution.',
    pricing: 'A reliable quotation depends on the confirmed scope, specifications and delivery requirements. We will not provide an unverified price.',
    other: 'We will review the details and identify the most appropriate next step.'
  };
  const priority = input.urgency === 'urgent'
    ? 'We have noted that this is time-sensitive. The timing will be reviewed before any commitment is made.'
    : 'We will review your message and confirm the next appropriate step.';
  return `Hello ${name},

Thank you for contacting NEXORA about ${topics[input.enquiryType] || topics.other}.

We understand your message as follows:
“${message}”

${guidance[input.enquiryType] || guidance.other}

${priority}

No order, booking or service commitment is created by this draft.

Regards,
NEXORA`;
}

function initLeadResponseTool() {
  const form = document.getElementById('lead-response-form');
  const output = document.getElementById('lead-draft');
  const copy = document.getElementById('copy-lead-draft');
  const status = document.getElementById('lead-draft-status');
  if (!form || !output || !copy || !status) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      output.value = buildLeadResponseDraft({
        customerName: document.getElementById('lead-name').value,
        enquiryType: document.getElementById('lead-type').value,
        urgency: document.getElementById('lead-urgency').value,
        message: document.getElementById('lead-message').value
      });
      copy.disabled = false;
      status.textContent = 'Draft generated locally. Review every detail before sending.';
    } catch (error) {
      output.value = '';
      copy.disabled = true;
      status.textContent = error.message;
    }
  });
  form.addEventListener('reset', () => {
    output.value = '';
    copy.disabled = true;
    status.textContent = 'Fields cleared. No information was sent or saved.';
  });
  copy.addEventListener('click', async () => {
    if (!output.value) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(output.value);
      } else {
        output.focus();
        output.select();
        const copied = document.execCommand('copy');
        if (!copied) throw new Error('Copy permission is unavailable. Select and copy the draft manually.');
      }
      status.textContent = 'Draft copied. Human review and sending are still required.';
    } catch (error) {
      status.textContent = 'Select the draft text and copy it manually. No message was sent.';
    }
  });
}
if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', initLeadResponseTool);
if (typeof module !== 'undefined' && module.exports) module.exports = { buildLeadResponseDraft };
