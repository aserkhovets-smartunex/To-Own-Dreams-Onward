import React, { useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/uk';
import './DeadlinePicker.scss';

interface DeadlinePickerProps {
  value: string | null;
  onChange: (value: string | null) => void;
}

const DeadlinePicker: React.FC<DeadlinePickerProps> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="deadline-picker">
      <button
        className={`deadline-picker__trigger ${value ? 'deadline-picker__trigger--active' : ''}`}
        onClick={() => setOpen(true)}
        title={value ? `Дедлайн: ${dayjs(value).format('DD.MM.YYYY HH:mm')}` : 'Додати дедлайн'}
        type="button"
      >
        📅
        {value && (
          <span className="deadline-picker__date">
            {dayjs(value).format('DD.MM HH:mm')}
          </span>
        )}
      </button>

      {value && (
        <button
          className="deadline-picker__clear"
          onClick={() => onChange(null)}
          title="Видалити дедлайн"
          type="button"
        >
          ✕
        </button>
      )}

      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="uk">
        <DateTimePicker
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          value={value ? dayjs(value) : null}
          onChange={(newValue: Dayjs | null) => {
            onChange(newValue ? newValue.toISOString() : null);
          }}
          slotProps={{
            textField: {
              sx: { display: 'none' },
            },
            popper: {
              sx: {
                '& .MuiPaper-root': {
                  borderRadius: '12px',
                  border: '2px solid #F2C4CD',
                  fontFamily: 'Muli, sans-serif',
                },
                '& .MuiPickersDay-root.Mui-selected': {
                  backgroundColor: '#051F45',
                },
                '& .MuiClock-pin, & .MuiClockPointer-root': {
                  backgroundColor: '#051F45',
                },
              },
            },
          }}
          minDateTime={dayjs()}
          ampm={false}
        />
      </LocalizationProvider>
    </div>
  );
};

export default DeadlinePicker;
