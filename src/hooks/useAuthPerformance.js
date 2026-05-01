import { useState, useCallback } from 'react';

export const useAuthPerformance = () => {
  const [performanceMetrics, setPerformanceMetrics] = useState({
    loginStartTime: 0,
    loginEndTime: 0,
    totalLoginDuration: 0
  });

  const startLoginTracking = useCallback(() => {
    const startTime = performance.now();
    setPerformanceMetrics(prev => ({
      ...prev,
      loginStartTime: startTime,
      loginEndTime: 0,
      totalLoginDuration: 0
    }));
  }, []);

  const endLoginTracking = useCallback(() => {
    const endTime = performance.now();
    setPerformanceMetrics(prev => ({
      ...prev,
      loginEndTime: endTime,
      totalLoginDuration: endTime - prev.loginStartTime
    }));
  }, []);

  const getLoginPerformance = useCallback(() => {
    return {
      startTime: performanceMetrics.loginStartTime,
      endTime: performanceMetrics.loginEndTime,
      duration: performanceMetrics.totalLoginDuration
    };
  }, [performanceMetrics]);

  return {
    startLoginTracking,
    endLoginTracking,
    getLoginPerformance
  };
};