const { sendPasswordResetEmail } = require('./utils/emailService');

async function testEmail() {
  console.log('Testing email functionality...');

  try {
    const result = await sendPasswordResetEmail('test@example.com', '123456');

    if (result.success) {
      console.log('✅ Email sent successfully!');
      console.log('Message ID:', result.messageId);
    } else {
      console.log('❌ Email failed to send');
      console.log('Error:', result.error);
    }
  } catch (error) {
    console.log('❌ Test failed with error:', error.message);
  }
}

testEmail();
