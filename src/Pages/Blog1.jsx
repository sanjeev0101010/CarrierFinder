import React from "react";
import BlogImage from '../assets/Images/blog1.jpg'; // Update path as needed
import BlogSearch from "../Components/BlogSearch";

const Blog1 = () => {
 return (
    <div className="flex  gap-8 m-5 pl-10">
      {/* Left Blog Content */}
      <div className="col-span-2 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Navigating Salary Negotiations
        </h1>
        <img
          src={BlogImage}
          alt="blog"
          className="w-[40.5rem] rounded-lg shadow-md"
        />

        <h3 className="text-lg text-gray-700">
          Category:{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Employers,
          </a>{" "}
          <a href="#" className="text-blue-600 hover:underline">
            General,
          </a>{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Interview
          </a>
        </h3>

        <h3 className="text-lg text-gray-700 pr-10">
          Discussing salary can feel uncomfortable, but it’s a crucial part of
          your career growth. Whether you’re starting a new job or seeking a
          raise, salary negotiations are an opportunity to assert your value —
          professionally and respectfully.
        </h3>

        <h3 className="text-lg text-gray-700">
          Here’s a complete guide to help you{" "}
          <strong>negotiate with confidence, clarity, and strategy</strong>.
        </h3>

        <div className="flex flex-col gap-8">
          {/* 🎯 1. Know Your Worth */}
          <div>
            <h1 className="text-xl font-semibold">🎯 1. Know Your Worth</h1>
            <ul className="list-disc list-inside mt-3 space-y-3 text-gray-700">
              <li>
                Before negotiating, understand what the market pays for your
                role, experience, and location.
              </li>
              <li>
                ✅ Use tools like:
                <ul className="list-disc list-inside ml-6">
                  <li>Glassdoor</li>
                  <li>Payscale</li>
                  <li>LinkedIn Salary Insights</li>
                </ul>
              </li>
              <li>
                Also, factor in your skills, certifications, and the demand for
                your expertise.
              </li>
            </ul>
          </div>

          {/* 🧠 2. Think Beyond Base Salary */}
          <div>
            <h1 className="text-xl font-semibold">
              🧠 2. Think Beyond Base Salary
            </h1>
            <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
              <li>Bonuses or commissions</li>
              <li>Health benefits</li>
              <li>Paid time off</li>
              <li>Remote work options</li>
              <li>Learning and development budgets</li>
              <li>Stock options or equity (if applicable)</li>
              <li className="text-blue-600">
                💡 Tip: Be open to negotiating benefits if the salary number is
                fixed.
              </li>
            </ul>
          </div>

          {/* 🗣️ 3. Practice the Conversation */}
          <div>
            <h1 className="text-xl font-semibold">
              🗣️ 3. Practice the Conversation
            </h1>
            <ul className="list-disc list-inside mt-3 space-y-3 text-gray-700">
              <li>Just like interviews, salary talks need preparation.</li>
              <li>
                Try saying:
                <div className="border-2 border-blue-400 shadow-md p-5 mt-3 text-gray-800 italic bg-blue-50">
                  “Based on my research and the value I bring, I was expecting a
                  salary in the range of ₹X to ₹Y. Is that possible?”
                </div>
              </li>
              <li>Stay polite but assertive. Confidence matters — not arrogance.</li>
            </ul>
          </div>

          {/* 🕒 4. Don’t Rush to Say Yes */}
          <div>
            <h1 className="text-xl font-semibold">🕒 4. Don’t Rush to Say Yes</h1>
            <ul className="list-disc list-inside mt-3 space-y-2 text-gray-700">
              <li>Express gratitude</li>
              <li>Ask for time to review</li>
              <li>Consider the full picture.</li>
            </ul>
            <p className="text-red-600 mt-2">
              🛑 Never feel pressured to accept on the spot. A thoughtful
              response shows professionalism.
            </p>
          </div>

          {/* 📈 5. Be Ready to Walk Away */}
          <div>
            <h1 className="text-xl font-semibold">📈 5. Be Ready to Walk Away</h1>
            <p className="text-gray-700 mt-3">
              Know your minimum acceptable salary. If the offer is far below
              your value and there’s no flexibility, it’s okay to decline —
              respectfully.
            </p>
            <p className="text-gray-700 mt-2">
              🔁 Sometimes saying no opens better doors — or even makes them
              reconsider your offer.
            </p>
          </div>

          {/* 🤝 6. Keep It Positive and Professional */}
          <div>
            <h1 className="text-xl font-semibold">
              🤝 6. Keep It Positive and Professional
            </h1>
            <ul className="list-disc list-inside mt-3 text-gray-700 space-y-1">
              <li>Stay calm and respectful</li>
              <li>Focus on value, not personal need</li>
              <li>Avoid ultimatums</li>
              <li>Show enthusiasm for the role</li>
            </ul>
            <p className="mt-2 text-gray-700">
              You want the company to see you as a collaborator, not a
              confrontational negotiator.
            </p>
          </div>

          {/* 🔚 Conclusion */}
          <div>
            <h1 className="text-xl font-semibold">
              🔚 Conclusion: Negotiation Is a Skill, Not a Conflict
            </h1>
            <p className="text-gray-700 mt-3">
              Negotiating your salary isn’t about being demanding — it’s about
              understanding your value and communicating it clearly. When done
              right, both you and the employer feel confident in the decision.
            </p>
            <p className="text-gray-700 font-semibold mt-2">
              You owe it to yourself to ask. And with the right approach, you’ll
              be more likely to hear “yes.”
            </p>
          </div>
        </div>
      </div>
       <BlogSearch/>
    </div>
  );
};

export default Blog1;

