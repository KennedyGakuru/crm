// Email service utility for real email integration
export const sendEmail = async (to: string, subject: string, body: string) => {
  try {
    // Create mailto link for desktop email clients
    const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open the default email client
    const link = document.createElement('a');
    link.href = mailtoLink;
    link.click();
    
    return { success: true, message: 'Email client opened successfully' };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, message: 'Failed to open email client' };
  }
};

export const makePhoneCall = (phoneNumber: string) => {
  try {
    // Clean phone number
    const cleanNumber = phoneNumber.replace(/[^\d\+]/g, '');
    const telLink = `tel:${cleanNumber}`;
    
    // Create and click tel link
    const link = document.createElement('a');
    link.href = telLink;
    link.click();
    
    return { success: true, message: 'Phone call initiated' };
  } catch (error) {
    console.error('Phone call error:', error);
    return { success: false, message: 'Failed to initiate phone call' };
  }
};

// Compose email with template
export const composeEmail = (to: string, template: 'followup' | 'meeting' | 'proposal' = 'followup') => {
  const templates = {
    followup: {
      subject: 'Following up on our conversation',
      body: `Hi there,\n\nI wanted to follow up on our recent conversation and see if you have any questions or if there's anything I can help you with.\n\nLooking forward to hearing from you.\n\nBest regards`
    },
    meeting: {
      subject: 'Meeting Request',
      body: `Hi there,\n\nI'd like to schedule a meeting to discuss our upcoming project. Please let me know your availability for the coming week.\n\nBest regards`
    },
    proposal: {
      subject: 'Project Proposal',
      body: `Hi there,\n\nI've prepared a proposal for your project. I'd be happy to discuss the details and answer any questions you might have.\n\nBest regards`
    }
  };

  const template_data = templates[template];
  return sendEmail(to, template_data.subject, template_data.body);
};