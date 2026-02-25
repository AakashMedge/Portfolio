import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import React, { useState, useEffect, useRef } from "react";

const Contact = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: "Aakash", text: "Hey! Thanks for checking out my portfolio. Got an idea, a bug to squash, or just wanna talk tech?", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const newUserMessage = {
            id: Date.now(),
            sender: "Me",
            text: inputValue,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputValue("");
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                sender: "Aakash",
                text: "Thanks for reaching out! You can email me directly at medgeaakash@gmail.com. I'll get back to you soon!",
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            }]);
        }, 3000);
    };

    return (
        <>
            <div id="window-header" className="border-b border-gray-200/50 bg-gray-50/80 backdrop-blur-md">
                <WindowControls target="contact" />
                <div className="flex-1 flex justify-center items-center">
                    <div className="flex items-center gap-2">
                        <img src="/images/dp4.jpeg" alt="Aakash" className="w-6 h-6 rounded-full object-cover" />
                        <span className="font-semibold text-gray-800 text-xs">To: Aakash</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col h-[400px] bg-white">
                {/* Chat History */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    <p className="text-center text-[10px] text-gray-400 font-medium mb-4">iMessage • Today {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>

                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'Me' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[70%] px-4 py-2 text-sm ${msg.sender === 'Me' ? 'bg-blue-500 text-white rounded-2xl rounded-tr-sm' : 'bg-gray-200 text-gray-800 rounded-2xl rounded-tl-sm'}`}>
                                <p>{msg.text}</p>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-gray-200 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-2 w-16 flex justify-center gap-1 items-center">
                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-gray-200">
                    <form onSubmit={handleSend} className="relative flex items-center">
                        <input
                            type="text"
                            className="w-full bg-gray-100 border border-gray-200 rounded-full py-2 px-4 pr-10 text-sm outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-blue-100 transition-all"
                            placeholder="iMessage"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                        <button
                            type="submit"
                            className={`absolute right-2 p-1.5 rounded-full transition-colors ${inputValue.trim() ? 'bg-blue-500 text-white' : 'text-gray-400'}`}
                            disabled={!inputValue.trim()}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;