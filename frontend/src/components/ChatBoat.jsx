import React from "react";
import ChatBot from "react-chatbotify";
import { useNavigate } from "react-router-dom";

const ChatBotComponent = ({ isOpen, setIsOpen }) => {

  const navigate = useNavigate();

  const optionsList = [
    "🛍 Browse Products",
    "👕 AI Try-On",
    "📦 Track Orders",
    "🛒 Cart Help",
    "💳 Payment Help",
    "🚚 Shipping Info",
    "🔄 Return Policy",
    "📞 Contact Support"
  ];

  const flow = {

    start: {

      message:
        "👋 Welcome to our Fashion Store! How can I help you today?",

      options: optionsList,

      chatInput: true,

      path: "handle_options"
    },

    handle_options: {

      message: (params) => {

        const input = params.userInput.toLowerCase();

        /* PRODUCT QUALITY QUESTIONS */

        if (
          input.includes("quality") ||
          input.includes("cloth") ||
          input.includes("fabric") ||
          input.includes("good") ||
          input.includes("premium")
        ) {
          return "✨ Our products are made with premium quality fabric and are carefully selected for comfort, durability, and modern fashion trends.";
        }

        /* BUTTON OPTIONS */

        switch (params.userInput) {

          case "🛍 Browse Products":
            return "Opening Collection Page...";

          case "👕 AI Try-On":
            return "Opening AI Try-On Page...";

          case "📦 Track Orders":
            return "Opening Orders Page...";

          case "🛒 Cart Help":
            return "Opening Cart Page...";

          case "💳 Payment Help":
            return "💳 We support secure online payments for a safe checkout experience.";

          case "🚚 Shipping Info":
            return "🚚 Orders are usually delivered within 3-7 business days.";

          case "🔄 Return Policy":
            return "🔄 Easy returns available for eligible products within return period.";

          case "📞 Contact Support":
            return "Opening Contact Support Page...";

          default:
            return "👋 Welcome to our Fashion Store! How can I help you today?";
        }
      },

      function: (params) => {

        switch (params.userInput) {

          case "🛍 Browse Products":
            navigate('/collection');
            break;

          case "👕 AI Try-On":
            navigate('/tryon');
            break;

          case "📦 Track Orders":
            navigate('/orders');
            break;

          case "🛒 Cart Help":
            navigate('/cart');
            break;

          case "📞 Contact Support":
            navigate('/contact');
            break;

          default:
            break;
        }
      },

      options: optionsList,

      path: "handle_options"
    }
  };

  if (!isOpen) return null;

  return (

    <div className="fixed top-24 right-5 z-50 w-[380px]">

      {/* HEADER */}

      <div className="bg-black text-white p-4 flex justify-between items-center rounded-t-2xl">

        <h2 className="font-semibold text-lg">
          AI Fashion Assistant
        </h2>

       <button
  onClick={() => setIsOpen(false)}
  className="text-xl hover:scale-110 transition-all dark:text-white"
  style={{ color: "black" }}
>
  ✖
</button>
      </div>

      {/* CHATBOT */}

      <div className="bg-white rounded-b-2xl overflow-hidden shadow-2xl text-black">

        <ChatBot

          flow={flow}

          settings={{

            general: {
              primaryColor: "#000000",
              secondaryColor: "#ffffff",
              fontFamily: "Outfit"
            },

            header: {
              title: "Fashion Support"
            },

            chatWindow: {
              showScrollbar: false
            }
          }}

          styles={{

            chatWindowStyle: {
              backgroundColor: "#ffffff"
            },

            botBubbleStyle: {
              backgroundColor: "#000000",
              color: "#ffffff"
            },

            userBubbleStyle: {
              backgroundColor: "#e5e5e5",
              color: "#000000"
            },

            


            chatInputStyle: {
              backgroundColor: "#ffffff",
              color: "#000000",
              border: "1px solid #d1d5db"
            },
             // ✅ ADD THIS
  sendButtonStyle: {
    backgroundColor: "#000000",
    color: "#ffffff",
    borderRadius: "6px"
  }

        
          }}

        />

      </div>

    </div>
  );
};

export default ChatBotComponent;