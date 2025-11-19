import React, { createContext, useContext, useState, ReactNode } from 'react';

// Template data types
interface EmailTemplate {
  id: string;
  operationId: string;
  status: '启用' | '停用';
}

interface WechatTemplate {
  id: string;
  operationId: string;
  status: '启用' | '停用';
}

interface TemplateContextType {
  emailTemplates: EmailTemplate[];
  wechatTemplates: WechatTemplate[];
  updateEmailTemplates: (templates: EmailTemplate[]) => void;
  updateWechatTemplates: (templates: WechatTemplate[]) => void;
  hasTemplates: (operationId: string) => boolean;
}

const TemplateContext = createContext<TemplateContextType | undefined>(undefined);

// Mock initial data
const mockEmailTemplates: EmailTemplate[] = [
  { id: 'EM001', operationId: 'OP001', status: '启用' },
  { id: 'EM002', operationId: 'OP004', status: '启用' },
  { id: 'EM003', operationId: 'OP001', status: '停用' }
];

const mockWechatTemplates: WechatTemplate[] = [
  { id: 'WC001', operationId: 'OP001', status: '启用' },
  { id: 'WC002', operationId: 'OP004', status: '启用' },
  { id: 'WC003', operationId: 'OP007', status: '停用' }
];

export const TemplateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [emailTemplates, setEmailTemplates] = useState<EmailTemplate[]>(mockEmailTemplates);
  const [wechatTemplates, setWechatTemplates] = useState<WechatTemplate[]>(mockWechatTemplates);

  const updateEmailTemplates = (templates: EmailTemplate[]) => {
    setEmailTemplates(templates);
  };

  const updateWechatTemplates = (templates: WechatTemplate[]) => {
    setWechatTemplates(templates);
  };

  const hasTemplates = (operationId: string): boolean => {
    // Check if operation has at least one enabled email or WeChat template
    const hasEmailTemplate = emailTemplates.some(
      t => t.operationId === operationId && t.status === '启用'
    );
    const hasWechatTemplate = wechatTemplates.some(
      t => t.operationId === operationId && t.status === '启用'
    );
    
    return hasEmailTemplate || hasWechatTemplate;
  };

  return (
    <TemplateContext.Provider
      value={{
        emailTemplates,
        wechatTemplates,
        updateEmailTemplates,
        updateWechatTemplates,
        hasTemplates
      }}
    >
      {children}
    </TemplateContext.Provider>
  );
};

export const useTemplateContext = () => {
  const context = useContext(TemplateContext);
  if (context === undefined) {
    throw new Error('useTemplateContext must be used within a TemplateProvider');
  }
  return context;
};
