import React from 'react';
import { useParams } from 'react-router-dom';

export const SkillDetail: React.FC = () => {
  const { skillId } = useParams<{ skillId: string }>();

  return (
    <div style={{ padding: '100px 20px', textAlign: 'center' }}>
      <h1>🛠️ 技能详情</h1>
      <p style={{ marginTop: '20px', color: '#00f5ff' }}>
        技能 ID: {skillId}
      </p>
    </div>
  );
};
