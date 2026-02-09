import IconTerms from "@/icons/IconTerms";
const TermsAndConditions = () => {
  return (
    <>
      {/* Top Section */}
      <section className="mt-24 pb-16 px-6 md:px-20">
        {/* Left Content */}
        <div className="flex-col relative z-10 gap-y-6 mx-auto max-w-lg justify-items-center">
          <IconTerms />
          <h4 className="font-semibold text-xl md:text-4xl dark:text-white text-black tracking-tighter mb-2 text-center flex flex-wrap items-center justify-center">
            <span className="flex items-center">Terms and Conditions</span>
          </h4>
          <p className="text-md text-neutral-500 max-w-2xl mx-auto pb-4 text-center">
            Welcome to Lomaa IT Solutions. By using our website and services,
            you agree to the following Terms and Conditions.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <div className="flex items-center max-w-xl mx-auto flex-col items-stretch mb-[6.5rem]">
        <div className="p-6 flex flex-col items-start gap-y-4 relative">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Services
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            Lomaa IT Solutions provides IT consulting, software development,
            cloud deployment, training, and related technology services. Details
            of each project, including scope, timelines, and costs, will be
            agreed upon before starting.
          </p>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            User Responsibilities
          </h3>
          <div className="flex flex-col gap-y-1">
            <ul className="px-5 list-decimal">
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Provide accurate and truthful information when engaging with us.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Do not misuse our services for illegal, harmful, or unauthorized
                activities.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Keep login and account details secure (if applicable).
              </li>
            </ul>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Payments & Refunds
          </h3>
          <div className="flex flex-col gap-y-1">
            <ul className="px-5 list-decimal">
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Payments must be made according to the agreed terms.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                Refunds or cancellations are subject to our refund policy.
              </li>
            </ul>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Intellectual Property
          </h3>
          <div className="flex flex-col gap-y-1">
            <ul className="px-5 list-decimal">
              <li className="text-[#0000008f] text-sm leading-relaxed">
                All content, designs, software, and materials created by Lomaa
                IT Solutions remain our intellectual property unless otherwise
                agreed in writing.
              </li>
              <li className="text-[#0000008f] text-sm leading-relaxed">
                You may not copy, modify, or distribute our materials without
                permission.
              </li>
            </ul>
          </div>
        </div>
        <div className="p-6 flex flex-col gap-y-4 relative items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Limitation of Liability
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            While we strive to deliver high-quality solutions, we do not
            guarantee error-free or uninterrupted services. Lomaa IT Solutions
            is not liable for indirect, incidental, or consequential damages
            arising from the use of our services.
          </p>
        </div>
        <div className="p-6 flex flex-col gap-y-4 items-start">
          <h3 className="text-lg text-[#050505e0] border-b-2 border-b-[#82cb15]">
            Termination
          </h3>
          <p className="text-[#0000008f] text-sm leading-relaxed">
            We may suspend or terminate access to our services if these Terms
            are violated.
          </p>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;
