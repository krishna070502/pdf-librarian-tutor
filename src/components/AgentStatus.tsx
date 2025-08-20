import React from 'react';
import { Brain, Search, Edit, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { AgentActivity } from '../types';

interface AgentStatusProps {
  activities: AgentActivity[];
  isProcessing: boolean;
}

const AgentStatus: React.FC<AgentStatusProps> = ({
  activities,
  isProcessing
}) => {
  const getAgentIcon = (agent: string) => {
    switch (agent) {
      case 'planner':
        return Brain;
      case 'retriever':
        return Search;
      case 'writer':
        return Edit;
      case 'critic':
        return CheckCircle2;
      default:
        return Brain;
    }
  };

  const getAgentColor = (agent: string) => {
    switch (agent) {
      case 'planner':
        return 'blue';
      case 'retriever':
        return 'green';
      case 'writer':
        return 'purple';
      case 'critic':
        return 'orange';
      default:
        return 'gray';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <Loader2 className="w-4 h-4 animate-spin" />;
      case 'completed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'error':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-blue-600';
      case 'completed':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatAgentName = (agent: string) => {
    return agent.charAt(0).toUpperCase() + agent.slice(1);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <Brain className="w-5 h-5 text-blue-600" />
        AI Agent Pipeline
      </h3>

      {!isProcessing && activities.length === 0 ? (
        <div className="text-center py-4 text-gray-500 text-sm">
          No agent activity
        </div>
      ) : (
        <div className="space-y-3">
          {activities.slice(-4).map((activity) => {
            const Icon = getAgentIcon(activity.agent);
            const color = getAgentColor(activity.agent);
            
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg bg-${color}-100 flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-4 h-4 text-${color}-600`} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm text-gray-900">
                      {formatAgentName(activity.agent)}
                    </span>
                    <div className={`flex items-center gap-1 ${getStatusColor(activity.status)}`}>
                      {getStatusIcon(activity.status)}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 break-words">
                    {activity.action}
                  </p>
                  
                  {activity.details && (
                    <p className="text-xs text-gray-500 mt-1">
                      {activity.details}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
          
          {isProcessing && (
            <div className="flex items-center gap-2 text-sm text-blue-600">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Pipeline processing...</span>
            </div>
          )}
        </div>
      )}
      
      <div className="mt-4 pt-3 border-t border-gray-200 text-xs text-gray-500">
        Multi-agent system with intelligent task routing
      </div>
    </div>
  );
};

export default AgentStatus;