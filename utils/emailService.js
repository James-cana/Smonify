const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'smonified@gmail.com',
    pass: 'ilvl jout olpg npib',
  },
});

// Send password reset email
const sendPasswordResetEmail = async (email, otp) => {
  try {
    const mailOptions = {
      from: 'Smonify <smonified@gmail.com>',
      to: email,
      subject: 'Password Reset - Smonify',
      html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 500px; margin: 0 auto; background: #121212; color: #ffffff;">
                    <div style="background: #1DB954; padding: 40px 30px; text-align: center;">
                        <h1 style="margin: 0; font-size: 42px; font-weight: 900; color: #000000;">Smonify</h1>
                    </div>
                    
                    <div style="background: #282828; padding: 40px 30px;">
                        <h2 style="color: #ffffff; margin: 0 0 24px 0; font-size: 24px; font-weight: 600;">Reset Your Password</h2>
                        
                        <p style="color: #b3b3b3; line-height: 1.6; margin-bottom: 32px; font-size: 16px;">
                            You requested to reset your password. Use the code below to complete the process.
                        </p>
                        
                        <div style="background: #1DB954; border-radius: 8px; padding: 24px; text-align: center; margin: 32px 0;">
                            <div style="font-size: 36px; font-weight: 700; color: #000000; letter-spacing: 4px; font-family: 'Circular Std', sans-serif;">
                                ${otp}
                            </div>
                        </div>
                        
                        <p style="color: #b3b3b3; line-height: 1.6; margin-bottom: 24px; font-size: 14px;">
                            This code expires in 10 minutes. If you didn't request this, please ignore this email.
                        </p>
                        
                        <div style="background: #404040; padding: 16px; border-radius: 6px; margin-top: 32px;">
                            <p style="margin: 0; color: #b3b3b3; font-size: 13px;">
                                <strong>Note:</strong> Never share this code. Smonify will never ask for it via email.
                            </p>
                        </div>
                    </div>
                    
                    <div style="text-align: center; padding: 24px 30px; background: #121212; border-top: 1px solid #404040;">
                        <p style="margin: 0 0 8px 0; color: #b3b3b3; font-size: 12px;">Sent to ${email}</p>
                        <p style="margin: 0; color: #b3b3b3; font-size: 12px;">© 2024 Smonify</p>
                    </div>
                </div>
            `,
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('Email sending error:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendPasswordResetEmail,
};
