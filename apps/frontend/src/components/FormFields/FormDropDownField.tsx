import React from "react";
import type { Control, FieldValues, RegisterOptions } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { FormControl } from "@mui/material";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

export interface DropDownOptionTypes {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FormDropDownFieldTypes {
  name: string;
  label: string;
  placeholder: string;
  type: string;
  control?: Control<FieldValues>;
  rules?: RegisterOptions<FieldValues, string>;
  required?: boolean;
  hidden?: boolean;
  options?: DropDownOptionTypes[];
}

export const FormDropDownField = ({
  name,
  label,
  placeholder,
  control,
  rules,
  required,
  options,
}: FormDropDownFieldTypes) => {
  return (
    <FormField
      control={control}
      name={name}
      rules={rules}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value} required={required}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {options?.map((option) => (
                <SelectItem key={option.value} value={option.value} disabled={option.disabled || false}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
