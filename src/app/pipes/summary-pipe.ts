// Custom Angular Pipe: SummaryPipe
// Shortens a string to a specified limit and appends '...' if truncated.

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary', // Pipe name to use in templates: {{ text | summary:50 }}
  standalone: true  // Can be used without declaring in a module
})
export class SummaryPipe implements PipeTransform {
  // value: string to transform, limit: max length (default 20)
  transform(value: string, limit: number = 20): string {
    if (!value) return ''; // Return empty string if input is null or undefined
    if (value.length <= limit) return value; // Return as-is if within limit
    return value.substring(0, limit) + '...'; // Truncate and add ellipsis
  }
}