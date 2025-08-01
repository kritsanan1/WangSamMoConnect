import React, { useState, useEffect } from 'react';
import { Input } from './input';
import { Textarea } from './textarea';
import { Label } from './label';
import { Alert, AlertDescription } from './alert';
import { validateForm, ValidationSchema } from '@/lib/security';
import { AlertCircle } from 'lucide-react';

interface FormFieldProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'password' | 'textarea' | 'number';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  validation?: ValidationSchema[string];
  showError?: boolean;
}

export function FormField({
  name,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required = false,
  disabled = false,
  className = '',
  validation,
  showError = true
}: FormFieldProps) {
  const [error, setError] = useState<string>('');
  const [touched, setTouched] = useState(false);

  // Validate field when value changes or on blur
  useEffect(() => {
    if (touched && validation) {
      const result = validateForm({ [name]: value }, { [name]: validation });
      setError(result.errors[name] || '');
    }
  }, [value, validation, name, touched]);

  const handleBlur = () => {
    setTouched(true);
  };

  const handleChange = (newValue: string) => {
    // Basic XSS prevention
    const sanitized = newValue.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    onChange(sanitized);
  };

  const inputProps = {
    id: name,
    name,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => 
      handleChange(e.target.value),
    onBlur: handleBlur,
    placeholder,
    disabled,
    className: `${className} ${error && touched ? 'border-red-500 focus:border-red-500' : ''}`,
    'aria-invalid': error && touched ? 'true' : 'false',
    'aria-describedby': error && touched ? `${name}-error` : undefined
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="text-sm font-medium">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      
      {type === 'textarea' ? (
        <Textarea {...inputProps} rows={4} />
      ) : (
        <Input {...inputProps} type={type} />
      )}
      
      {error && touched && showError && (
        <Alert variant="destructive" className="py-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription id={`${name}-error`}>
            {error}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}

interface SecureBulkFormProps {
  data: Record<string, any>;
  onChange: (data: Record<string, any>) => void;
  schema: ValidationSchema;
  fields: Array<{
    name: string;
    label: string;
    type?: FormFieldProps['type'];
    placeholder?: string;
    required?: boolean;
  }>;
  className?: string;
}

export function SecureBulkForm({
  data,
  onChange,
  schema,
  fields,
  className = ''
}: SecureBulkFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFieldChange = (name: string, value: string) => {
    const newData = { ...data, [name]: value };
    onChange(newData);

    // Real-time validation
    const result = validateForm(newData, schema);
    setErrors(result.errors);
  };

  const validateAll = () => {
    const result = validateForm(data, schema);
    setErrors(result.errors);
    return result.isValid;
  };

  // Expose validation function to parent
  React.useImperativeHandle(React.createRef(), () => ({
    validate: validateAll
  }));

  return (
    <div className={`space-y-4 ${className}`}>
      {fields.map((field) => (
        <FormField
          key={field.name}
          name={field.name}
          label={field.label}
          type={field.type}
          placeholder={field.placeholder}
          value={data[field.name] || ''}
          onChange={(value) => handleFieldChange(field.name, value)}
          required={field.required}
          validation={schema[field.name]}
          showError={Object.prototype.hasOwnProperty.call(errors, field.name)}
        />
      ))}
    </div>
  );
}