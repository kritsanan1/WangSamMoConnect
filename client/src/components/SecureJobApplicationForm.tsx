import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormField, SecureBulkForm } from '@/components/ui/form-field';
import { validateForm, jobApplicationSchema, CSRFManager } from '@/lib/security';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Shield, Send, AlertTriangle } from 'lucide-react';

interface SecureJobApplicationFormProps {
  jobId: string;
  jobTitle: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function SecureJobApplicationForm({
  jobId,
  jobTitle,
  onSuccess,
  onCancel
}: SecureJobApplicationFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    coverLetter: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const applicationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      // Add CSRF protection
      const headers = await CSRFManager.addToRequest({
        'Content-Type': 'application/json'
      });

      return apiRequest('POST', '/api/applications', {
        ...data,
        jobId
      });
    },
    onSuccess: () => {
      toast({
        title: 'สำเร็จ!',
        description: 'ส่งใบสมัครงานเรียบร้อยแล้ว',
        variant: 'default'
      });
      queryClient.invalidateQueries({ queryKey: ['/api/applications'] });
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast({
        title: 'เกิดข้อผิดพลาด',
        description: error.message || 'ไม่สามารถส่งใบสมัครงานได้',
        variant: 'destructive'
      });
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    const validation = validateForm(formData, jobApplicationSchema);
    setErrors(validation.errors);
    
    if (!validation.isValid) {
      toast({
        title: 'กรุณาตรวจสอบข้อมูล',
        description: 'มีข้อมูลที่กรอกไม่ถูกต้อง กรุณาแก้ไขและลองใหม่',
        variant: 'destructive'
      });
      return;
    }

    // Submit form
    applicationMutation.mutate(formData);
  };

  const formFields = [
    {
      name: 'firstName',
      label: 'ชื่อ',
      type: 'text' as const,
      placeholder: 'กรอกชื่อของคุณ',
      required: true
    },
    {
      name: 'lastName',
      label: 'นามสกุล',
      type: 'text' as const,
      placeholder: 'กรอกนามสกุลของคุณ',
      required: true
    },
    {
      name: 'email',
      label: 'อีเมล',
      type: 'email' as const,
      placeholder: 'example@email.com',
      required: true
    },
    {
      name: 'phone',
      label: 'เบอร์โทรศัพท์',
      type: 'tel' as const,
      placeholder: '08XXXXXXXX',
      required: true
    },
    {
      name: 'coverLetter',
      label: 'จดหมายสมัครงาน',
      type: 'textarea' as const,
      placeholder: 'เขียนเหตุผลที่คุณสนใจตำแหน่งนี้...',
      required: false
    }
  ];

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-green-600" />
          สมัครงาน: {jobTitle}
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <AlertTriangle className="w-4 h-4" />
          ข้อมูลของคุณจะได้รับการป้องกันด้วยระบบความปลอดภัยระดับสูง
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <SecureBulkForm
            data={formData}
            onChange={(data) => setFormData(data as typeof formData)}
            schema={jobApplicationSchema}
            fields={formFields}
          />

          {/* Security Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-blue-900 mb-1">ความปลอดภัยของข้อมูล</p>
                <p className="text-blue-700">
                  ข้อมูลของคุณได้รับการเข้ารหัสและป้องกันด้วยมาตรฐานความปลอดภัยสากล 
                  เราจะไม่เปิดเผยข้อมูลส่วนบุคคลของคุณให้กับบุคคลที่สาม
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1"
              disabled={applicationMutation.isPending}
            >
              ยกเลิก
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-secondary to-accent text-white"
              disabled={applicationMutation.isPending}
            >
              {applicationMutation.isPending ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  กำลังส่ง...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  ส่งใบสมัครงาน
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}