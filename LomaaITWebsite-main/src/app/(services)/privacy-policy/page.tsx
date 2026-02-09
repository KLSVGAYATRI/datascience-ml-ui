import { IconPrivacy } from "@/icons/IconPrivacy";
const PrivacyAndPolicy = () => {
  return (
    <>
      {/* Top Section */}
      <section className="mt-24 pb-16 px-6 md:px-20">
        {/* Left Content */}
        <div className="flex-col relative z-10 gap-y-6 mx-auto max-w-lg justify-items-center">
          <IconPrivacy />
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 text-center flex flex-wrap items-center justify-center">
            <span className="flex items-center">Privacy Policy</span>
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4 text-center">
            At Lomaa IT Solutions, we respect your privacy and are committed to protecting your personal information.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <div className="flex items-center max-w-xl mx-auto flex-col items-stretch mb-[6.5rem]">
        <div className="p-6 flex flex-col items-start gap-y-4 relative">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Information We Collect
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            We may collect:
          </p>
          <ul className="px-5 list-decimal">
            <li className="text-[#0000008f] text-sm leading-relaxed">
              Contact details such as name, email, and phone number
            </li>
            <li className="text-[#0000008f] text-sm leading-relaxed">
              Business/project-related information for service delivery.
            </li>
            <li className="text-[#0000008f] text-sm leading-relaxed">
              Technical data such as IP address, browser type, and cookies.
            </li>
          </ul>
        </div>
        <div className="p-6 flex flex-col items-start gap-y-4 relative">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            How We Use Your Information
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            We use collected information to:
          </p>
          <ul className="px-5 list-decimal">
            <li className="text-[#0000008f] text-sm leading-relaxed">
              Provide and improve our services.
            </li>
            <li className="text-[#0000008f] text-sm leading-relaxed">
              Communicate updates, offers, and project-related details
            </li>
            <li className="text-[#0000008f] text-sm leading-relaxed">
              Ensure security and comply with legal requirements.
            </li>
          </ul>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Sharing of Information
          </h3>
          <div className="flex flex-col gap-y-1">
            <ul className="px-5 list-decimal">
              <li className="text-[#0000008f] text-sm leading-relaxed">
                We do not sell or rent your personal data
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Information may be shared with trusted service providers or as
                required by law.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Keep login and account details secure (if applicable).
              </li>
            </ul>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Data Security
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            We implement standard security measures to safeguard your data.
            However, no online system is completely secure.
          </p>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Your Rights
          </h3>
          <div className="flex flex-col gap-y-1">
            <p className="text-[#0000008f] text-sm leading-relaxed">
              You have the right to:
            </p>
            <ul className="px-5 list-decimal">
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Access your personal information.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Request corrections or deletion of your data.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Opt out of promotional communications.
              </li>
            </ul>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Cookies
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            Our website may use cookies to enhance browsing experience. You can
            disable cookies in your browser settings.
          </p>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Third-Party Links
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            Our website may contain links to third-party websites. We are not
            responsible for their privacy practices.
          </p>
        </div>
        <div className="p-6 flex flex-col gap-y-4 items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Updates to This Policy
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            We may update this Privacy Policy from time to time. Please check
            this page for the latest version. For privacy-related concerns,
            contact us at: info@lomaait.com
          </p>
        </div>
      </div>
    </>
  );
};

export default PrivacyAndPolicy;
