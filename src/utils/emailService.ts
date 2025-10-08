// Email service utility
export const sendEmail = async (to: string, subject: string, body: string) => {
  // In a real app, this would integrate with an email service like SendGrid, Mailgun, etc.
  // For demo purposes, we'll simulate the email sending
  
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create mailto link as fallback
    const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
    
    return { success: true, message: 'Email client opened successfully' };
  } catch (error) {
    return { success: false, message: 'Failed to open email client' };
  }
};

export const makePhoneCall = (phoneNumber: string) => {
  // Create tel link
  const telLink = `tel:${phoneNumber}`;
  window.open(telLink);
};