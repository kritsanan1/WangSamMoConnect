import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, AlertTriangle, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

interface VulnerabilityReport {
  timestamp: string;
  dependencies: Array<{
    id: string;
    title: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    package: string;
    version: string;
    description: string;
    recommendation: string;
  }>;
  security: Array<{
    type: 'header' | 'csp' | 'cors' | 'ssl' | 'auth';
    severity: 'low' | 'medium' | 'high';
    message: string;
    recommendation: string;
  }>;
  summary: {
    high: number;
    medium: number;
    low: number;
    total: number;
  };
}

export default function SecurityDashboard() {
  const { toast } = useToast();
  const [lastScanTime, setLastScanTime] = useState<string | null>(null);

  const { data: securityReport, isLoading, refetch } = useQuery<VulnerabilityReport>({
    queryKey: ['/api/security/scan'],
    retry: false,
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });

  const scanMutation = useMutation({
    mutationFn: () => apiRequest('POST', '/api/security/scan'),
    onSuccess: () => {
      setLastScanTime(new Date().toISOString());
      refetch();
      toast({
        title: 'การสแกนความปลอดภัยเสร็จสิ้น',
        description: 'ระบบได้ตรวจสอบช่องโหว่ความปลอดภัยเรียบร้อยแล้ว',
        variant: 'default'
      });
    },
    onError: () => {
      toast({
        title: 'การสแกนล้มเหลว',
        description: 'ไม่สามารถตรวจสอบความปลอดภัยได้ในขณะนี้',
        variant: 'destructive'
      });
    }
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-600 text-white';
      case 'high':
        return 'bg-red-500 text-white';
      case 'medium':
        return 'bg-yellow-500 text-white';
      case 'low':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getOverallStatus = () => {
    if (!securityReport) return { status: 'unknown', color: 'text-gray-500' };
    
    if (securityReport.summary.high > 0) {
      return { status: 'ความเสี่ยงสูง', color: 'text-red-600' };
    } else if (securityReport.summary.medium > 0) {
      return { status: 'ความเสี่ยงปานกลาง', color: 'text-yellow-600' };
    } else if (securityReport.summary.low > 0) {
      return { status: 'ความเสี่ยงต่ำ', color: 'text-blue-600' };
    } else {
      return { status: 'ปลอดภัย', color: 'text-green-600' };
    }
  };

  const overallStatus = getOverallStatus();

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-2xl font-bold">แดชบอร์ดความปลอดภัย</h1>
            <p className="text-gray-600">ตรวจสอบช่องโหว่และความปลอดภัยของระบบ</p>
          </div>
        </div>
        <Button
          onClick={() => scanMutation.mutate()}
          disabled={scanMutation.isPending || isLoading}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${scanMutation.isPending ? 'animate-spin' : ''}`} />
          สแกนใหม่
        </Button>
      </div>

      {/* Security Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              {overallStatus.status === 'ปลอดภัย' ? (
                <CheckCircle className="w-8 h-8 text-green-600" />
              ) : (
                <XCircle className="w-8 h-8 text-red-600" />
              )}
              <div>
                <p className="text-sm text-gray-600">สถานะระบบ</p>
                <p className={`font-semibold ${overallStatus.color}`}>
                  {overallStatus.status}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <div>
                <p className="text-sm text-gray-600">ความเสี่ยงสูง</p>
                <p className="text-2xl font-bold text-red-600">
                  {securityReport?.summary.high || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
              <div>
                <p className="text-sm text-gray-600">ความเสี่ยงปานกลาง</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {securityReport?.summary.medium || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">ความเสี่ยงต่ำ</p>
                <p className="text-2xl font-bold text-blue-600">
                  {securityReport?.summary.low || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Last Scan Info */}
      {securityReport && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            การสแกนล่าสุด: {new Date(securityReport.timestamp).toLocaleString('th-TH')}
            {' • '}
            พบปัญหาทั้งหมด {securityReport.summary.total} รายการ
          </AlertDescription>
        </Alert>
      )}

      {/* Dependency Vulnerabilities */}
      {securityReport && securityReport.dependencies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
              ช่องโหว่ในไลบรารี
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {securityReport.dependencies.map((vuln) => (
                <div key={vuln.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold">{vuln.title}</h4>
                      <p className="text-sm text-gray-600">{vuln.package} v{vuln.version}</p>
                    </div>
                    <Badge className={getSeverityColor(vuln.severity)}>
                      {vuln.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">{vuln.description}</p>
                  <p className="text-sm text-blue-600 font-medium">
                    💡 {vuln.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security Issues */}
      {securityReport && securityReport.security.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" />
              ปัญหาความปลอดภัย
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {securityReport.security.map((issue, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-semibold">{issue.message}</h4>
                      <p className="text-sm text-gray-600">ประเภท: {issue.type}</p>
                    </div>
                    <Badge className={getSeverityColor(issue.severity)}>
                      {issue.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-blue-600 font-medium">
                    💡 {issue.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* All Clear Message */}
      {securityReport && securityReport.summary.total === 0 && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-6 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-green-800 mb-2">
              ระบบปลอดภัย!
            </h3>
            <p className="text-green-700">
              ไม่พบช่องโหว่หรือปัญหาความปลอดภัยในระบบ การป้องกันทั้งหมดทำงานอย่างปกติ
            </p>
          </CardContent>
        </Card>
      )}

      {isLoading && (
        <Card>
          <CardContent className="p-6 text-center">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p>กำลังตรวจสอบความปลอดภัย...</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}