import React from 'react';

interface MessageProps {
  role: 'user' | 'assistant';
  content: string;
}

export const MessageItem: React.FC<MessageProps> = ({ role, content }) => {
  return (
    <div className={`message ${role}`}>
      {content}
    </div>
  );
};