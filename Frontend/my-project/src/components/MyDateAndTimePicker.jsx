import React from 'react';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export default function MyDateAndTimePicker({ 
  value, 
  label, 
  onChange,  
  minDate,   
  maxDate    
}) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateTimePicker
        label={label}
        value={value}
        onChange={onChange}
        minDate={minDate}
        maxDate={maxDate}
        shouldDisableTime={(timeValue, clockType) => {
          if (clockType === "hours") {
            return timeValue < 8 || timeValue > 20; // disable hours outside 8AM-8PM
          }
          return false;
        }}
        slotProps={{
          textField: {
            fullWidth: true,
            sx: {
              '& .MuiOutlinedInput-root': {
                backgroundColor: '#F0F0F0',
                borderRadius: '12px',
                border: 'none',
                '& fieldset': { border: 'none' },
                '&:hover fieldset': { border: 'none' },
                '&.Mui-focused fieldset': { border: '2px solid #F38030' },
              },
              '& .MuiInputLabel-root': {
                color: '#626262',
                fontSize: '12px',
                '@media (min-width: 768px)': { fontSize: '16px' },
              },
              '& .MuiInputBase-input': {
                color: '#3C3A3F',
                fontSize: '16px',
                padding: '10px',
                '@media (min-width: 768px)': { fontSize: '20px' },
              },
            },
          },
        }}
      />
    </LocalizationProvider>
  );
}
