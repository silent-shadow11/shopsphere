const OtpEmailTemplate = (otp) => {
  return `
    <div>
      <h1>ShopSphere</h1>
      <h2>Your OTP is ${otp}</h2>
      <p>This OTP is valid for 5 minutes.</p>
      <p>Do not share your OTP with anyone.</p>
    </div>
  `;
};

export { OtpEmailTemplate };