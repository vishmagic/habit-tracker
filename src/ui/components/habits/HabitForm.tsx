import React, { useState } from 'react';
import { Habit, HabitFrequency } from '@/domain/habits/models/Habit';
import { Button } from '@/ui/components/common/Button';
import { Input } from '@/ui/components/common/Input';

interface HabitFormProps {
  initialData?: Partial<Habit>;
  onSubmit: (habitData: Omit<Habit, 'id' | 'createdAt' | 'archived'>) => void;
  onCancel: () => void;
}

export const HabitForm: React.FC<HabitFormProps> = ({
  initialData = {},
  onSubmit,
  onCancel,
}) => {
  // Form state
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    description: initialData.description || '',
    frequency: initialData.frequency || 'daily' as HabitFrequency,
    color: initialData.color || 'primary',
    icon: initialData.icon || '',
    goal: initialData.goal || undefined,
    customFrequency: initialData.customFrequency || { days: [] },
  });
  
  // Form errors
  const [errors, setErrors] = useState<{
    name?: string;
    description?: string;
    frequency?: string;
  }>({});
  
  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error on change
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };
  
  // Handle number input changes
  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numberValue = value ? parseInt(value, 10) : undefined;
    
    setFormData(prev => ({
      ...prev,
      [name]: numberValue,
    }));
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    const newErrors: typeof errors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.frequency) {
      newErrors.frequency = 'Frequency is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // Submit form data
    onSubmit({
      name: formData.name.trim(),
      description: formData.description.trim() || undefined,
      frequency: formData.frequency,
      color: formData.color,
      icon: formData.icon || undefined,
      goal: formData.goal,
      customFrequency: formData.frequency === 'custom' ? formData.customFrequency : undefined,
    });
  };
  
  // Color options
  const colorOptions = [
    { value: 'primary', label: 'Blue (Default)' },
    { value: 'red', label: 'Red' },
    { value: 'green', label: 'Green' },
    { value: 'purple', label: 'Purple' },
    { value: 'yellow', label: 'Yellow' },
  ];
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Habit Name */}
      <div>
        <Input
          label="Habit Name"
          id="name"
          name="name"
          type="text"
          placeholder="e.g., Drink Water, Read Books"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
      </div>
      
      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description (Optional)
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          placeholder="Add some details about your habit"
          value={formData.description}
          onChange={handleChange}
        />
      </div>
      
      {/* Frequency */}
      <div>
        <label htmlFor="frequency" className="block text-sm font-medium text-gray-700 mb-1">
          Frequency
        </label>
        <select
          id="frequency"
          name="frequency"
          className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          value={formData.frequency}
          onChange={handleChange}
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="custom">Custom</option>
        </select>
        {errors.frequency && (
          <p className="mt-1 text-sm text-danger-600">{errors.frequency}</p>
        )}
      </div>
      
      {/* Custom Frequency (conditionally rendered) */}
      {formData.frequency === 'custom' && (
        <div className="pl-4 border-l-2 border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            Custom frequency options will be available in a future update.
          </p>
        </div>
      )}
      
      {/* Color Selection */}
      <div>
        <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-1">
          Color
        </label>
        <div className="grid grid-cols-5 gap-2">
          {colorOptions.map((color) => (
            <div
              key={color.value}
              className={`
                h-10 rounded-md border-2 flex items-center justify-center cursor-pointer
                ${formData.color === color.value ? 'border-gray-900' : 'border-gray-300'}
              `}
              onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
            >
              <div
                className={`w-6 h-6 rounded-full ${
                  color.value === 'primary' ? 'bg-primary-500' :
                  color.value === 'red' ? 'bg-red-500' :
                  color.value === 'green' ? 'bg-green-500' :
                  color.value === 'purple' ? 'bg-purple-500' :
                  'bg-yellow-500'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
      
      {/* Goal (Optional) */}
      <div>
        <Input
          label="Goal (Optional)"
          id="goal"
          name="goal"
          type="number"
          placeholder="e.g., 8 glasses of water"
          value={formData.goal?.toString() || ''}
          onChange={handleNumberChange}
          helperText="Set a numeric goal for this habit if applicable"
        />
      </div>
      
      {/* Form Actions */}
      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit">
          {initialData.id ? 'Update Habit' : 'Create Habit'}
        </Button>
      </div>
    </form>
  );
};