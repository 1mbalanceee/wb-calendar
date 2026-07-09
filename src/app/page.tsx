'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Clock,
  User,
  Users,
  Calendar as CalendarIcon,
  AlertCircle,
  CheckCircle2,
  Trash2,
  RotateCcw,
  TrendingUp,
  Scissors,
  Camera,
  MapPin,
  Truck,
  Tag,
  Plus,
  Filter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Activity,
  Search,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Types & Interfaces
interface Meeting {
  id: string;
  initiator: string;
  participants: string[];
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  duration: number; // minutes
  description: string;
  category: "Маркетинг" | "Производство" | "Фотосессии" | "Закупки" | "Логистика" | "SMM" | "Другое";
}

interface Employee {
  name: string;
  role: string;
  department: string;
  avatarColor: string;
}

// Exactly 60 core employees across 8 departments
const INITIAL_EMPLOYEES: Employee[] = [
  // Руководство (Heads)
  { name: "Павел", role: "Основатель / CEO", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },
  { name: "Аня", role: "Маркетинг-директор / CMO", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },
  { name: "Катя", role: "Главный конструктор лекал", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },
  { name: "Игорь", role: "Руководитель логистики", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },
  { name: "Влад", role: "Старший байер", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },
  { name: "Ксения", role: "Арт-директор / Фотограф", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },
  { name: "Денис", role: "IT-директор / Tech Lead", department: "Руководство", avatarColor: "bg-[#F0E6F5] text-[#76588A] border-[#D6C4E8]" },

  // Дизайн и Стиль (Design)
  { name: "Лена", role: "Дизайнер одежды", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Юля", role: "Стилист лукбуков", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Полина", role: "Дизайнер аксессуаров", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Кира", role: "Конструктор трикотажа", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Алина", role: "Художник по принтам", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Даниил", role: "Стилист бренда", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Лиза", role: "Помощник дизайнера", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
  { name: "Яна", role: "Иллюстратор", department: "Дизайн", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },

  // Производство (Production)
  { name: "Ольга", role: "Технолог швейного цеха", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Наташа", role: "Контроль качества", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Кирилл", role: "Менеджер фабрики (РФ)", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Татьяна", role: "Закройщик", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Лариса", role: "Ведущая швея", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Марина", role: "Технолог трикотажа", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Светлана", role: "Мастер раскройного цеха", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Галина", role: "Нормировщик", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
  { name: "Анна", role: "Кладовщик материалов", department: "Производство", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },

  // Закупки и Логистика (Logistics)
  { name: "Артем", role: "Логист по РФ и СНГ", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Даша", role: "Управляющая складом", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Михаил", role: "Декларант ВЭД", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Семен", role: "Специалист по карго", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Егор", role: "Координатор поставок", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Вадим", role: "Менеджер фабрик (Китай)", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Олег", role: "Складской учет", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },
  { name: "Григорий", role: "Логист по Турции", department: "Логистика", avatarColor: "bg-[#E5F7ED] text-[#2C8052] border-[#C3EFD3]" },

  // Маркетинг и PR (Marketing)
  { name: "Саша", role: "Influence-менеджер", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Вероника", role: "PR-менеджер", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Олеся", role: "Специалист по рассылкам", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Элина", role: "Менеджер спецпроектов", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Стас", role: "Настройщик Яндекс.Директ", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Ирина", role: "Инфлюенс-координатор", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Артур", role: "Трафик-менеджер", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },
  { name: "Кристина", role: "Ассистент PR", department: "Маркетинг", avatarColor: "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]" },

  // Контент и SMM (Content)
  { name: "Маша", role: "SMM-продюсер / Reels", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Соня", role: "Редактор бренда", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Рита", role: "Контент-продюсер съемок", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Тимофей", role: "Видеограф", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Максим", role: "Ретушер кадров", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Алена", role: "Менеджер TikTok", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Антон", role: "Копирайтер соцсетей", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
  { name: "Зоя", role: "Инстаграм-модератор", department: "Контент", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },

  // Маркетплейсы и Аналитика (Marketplaces)
  { name: "Дима", role: "Трафик-менеджер WB", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Никита", role: "Аналитик WB/Ozon", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Оксана", role: "Аккаунт-менеджер WB", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Сергей", role: "Ценообразование Ozon", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Юрий", role: "Аналитик поставок", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Вика", role: "SEO-оптимизатор WB", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Роман", role: "Контент-менеджер карточек", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
  { name: "Инна", role: "Менеджер рекламы WB", department: "Маркетплейсы", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },

  // IT-Отдел и Поддержка (Tech)
  { name: "Федор", role: "Frontend разработчик", department: "Разработка", avatarColor: "bg-[#E6F7FA] text-[#2C808D] border-[#CCF0F5]" },
  { name: "Андрей", role: "Backend разработчик", department: "Разработка", avatarColor: "bg-[#E6F7FA] text-[#2C808D] border-[#CCF0F5]" },
  { name: "Степан", role: "QA Инженер (Тестировщик)", department: "Разработка", avatarColor: "bg-[#E6F7FA] text-[#2C808D] border-[#CCF0F5]" },
  { name: "Евгений", role: "Системный администратор", department: "Разработка", avatarColor: "bg-[#E6F7FA] text-[#2C808D] border-[#CCF0F5]" }
];

// Helper to get dates of the current week (Monday to Sunday) relative to now
const getWeekDates = (baseDate: Date) => {
  const currentDay = baseDate.getDay();
  const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() + distanceToMonday);

  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d);
  }
  return dates;
};

// Formats a Date to YYYY-MM-DD local time
const formatDateString = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Formats a Date string to readable Russian format
const formatDateReadable = (dateStr: string) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  const formatter = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' });
  const parts = formatter.formatToParts(d);

  let dayNum = '';
  let monthName = '';
  let weekdayName = '';

  parts.forEach(part => {
    if (part.type === 'day') dayNum = part.value;
    if (part.type === 'month') monthName = part.value;
    if (part.type === 'weekday') weekdayName = part.value;
  });

  const capitalizedWeekday = weekdayName.charAt(0).toUpperCase() + weekdayName.slice(1);
  return {
    dayMonth: `${dayNum} ${monthName}`,
    weekday: capitalizedWeekday
  };
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Маркетинг": return <TrendingUp className="w-4 h-4 text-[#C44D93]" />;
    case "Производство": return <Scissors className="w-4 h-4 text-[#8E6FA3]" />;
    case "Фотосессии": return <Camera className="w-4 h-4 text-teal-600" />;
    case "Закупки": return <MapPin className="w-4 h-4 text-indigo-600" />;
    case "Логистика": return <Truck className="w-4 h-4 text-emerald-600" />;
    case "SMM": return <Tag className="w-4 h-4 text-orange-600" />;
    default: return <Users className="w-4 h-4 text-[#5D476B]" />;
  }
};

const getCategoryBadgeColor = (category: string) => {
  switch (category) {
    case "Маркетинг": return "bg-[#FDF0F6] text-[#C44D93] border-[#F9D6E7]";
    case "Производство": return "bg-[#F5E6F0] text-[#8E6FA3] border-[#E5DDF0]";
    case "Фотосессии": return "bg-teal-50 text-teal-700 border-teal-100";
    case "Закупки": return "bg-indigo-50 text-indigo-700 border-indigo-100";
    case "Логистика": return "bg-emerald-50 text-emerald-700 border-emerald-100";
    case "SMM": return "bg-orange-50 text-orange-700 border-orange-100";
    default: return "bg-stone-50 text-stone-700 border-stone-100";
  }
};

const getDeptEmoji = (dept: string) => {
  switch (dept) {
    case "Руководство": return "👑";
    case "Дизайн": return "🎨";
    case "Производство": return "🧵";
    case "Логистика": return "🚚";
    case "Маркетинг": return "📈";
    case "Контент": return "📱";
    case "Маркетплейсы": return "🛒";
    case "Разработка": return "💻";
    default: return "👥";
  }
};

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [currentWeekBaseDate, setCurrentWeekBaseDate] = useState<Date>(new Date());
  const [mskTime, setMskTime] = useState('');
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Custom smart filter state
  const [selectedEmployeeFilter, setSelectedEmployeeFilter] = useState('');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [filterSearchQuery, setFilterSearchQuery] = useState('');
  const [hoveredDept, setHoveredDept] = useState<string | null>("Руководство");

  // AI input states
  const [aiInput, setAiInput] = useState('');
  const [aiFeedback, setAiFeedback] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Manual booking form states
  const [initiator, setInitiator] = useState('');
  const [participants, setParticipants] = useState<string[]>([]);
  const [participantInput, setParticipantInput] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [startTime, setStartTime] = useState('12:00');
  const [duration, setDuration] = useState('30');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Meeting['category']>("Другое");

  // Notification states
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Highlights trigger for parsed inputs
  const [highlightPulse, setHighlightPulse] = useState(false);

  // Custom Autocomplete suggestions state
  const [initSuggestions, setInitSuggestions] = useState<Employee[]>([]);
  const [partSuggestions, setPartSuggestions] = useState<Employee[]>([]);
  const [showInitDropdown, setShowInitDropdown] = useState(false);
  const [showPartDropdown, setShowPartDropdown] = useState(false);

  // References
  const initInputRef = useRef<HTMLInputElement>(null);
  const partInputRef = useRef<HTMLInputElement>(null);
  const initDropdownRef = useRef<HTMLDivElement>(null);
  const partDropdownRef = useRef<HTMLDivElement>(null);
  const filterDropdownRef = useRef<HTMLDivElement>(null);

  // Initialize and load data
  useEffect(() => {
    setMounted(true);

    // Live MSK Clock
    const updateMSKTime = () => {
      const timeStr = new Date().toLocaleTimeString('ru-RU', {
        timeZone: 'Europe/Moscow',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      setMskTime(timeStr);
    };

    updateMSKTime();
    const interval = setInterval(updateMSKTime, 1000);

    // Load employees
    const savedEmployees = localStorage.getItem('atelier-employees');
    let currentEmployees = INITIAL_EMPLOYEES;
    if (savedEmployees) {
      try {
        currentEmployees = JSON.parse(savedEmployees);
        // Sync color and settings in case core team elements are missing
        if (currentEmployees.length < INITIAL_EMPLOYEES.length) {
          INITIAL_EMPLOYEES.forEach(ie => {
            if (!currentEmployees.some(ce => ce.name.toLowerCase() === ie.name.toLowerCase())) {
              currentEmployees.push(ie);
            }
          });
        }
        setEmployees(currentEmployees);
      } catch (e) {
        setEmployees(INITIAL_EMPLOYEES);
        localStorage.setItem('atelier-employees', JSON.stringify(INITIAL_EMPLOYEES));
      }
    } else {
      setEmployees(INITIAL_EMPLOYEES);
      localStorage.setItem('atelier-employees', JSON.stringify(INITIAL_EMPLOYEES));
    }

    // Load meetings
    const saved = localStorage.getItem('atelier-meetings');
    const weekDates = getWeekDates(new Date());

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMeetingDate(formatDateString(tomorrow));

    if (saved) {
      try {
        const loaded: any[] = JSON.parse(saved);
        // Safe mapping to convert legacy participant: string to participants: string[]
        const sanitized = loaded.map(m => {
          if (!m.participants) {
            m.participants = m.participant ? [m.participant] : [];
          }
          return m;
        });
        setMeetings(sanitized);
      } catch (e) {
        setMeetings(generateSeedData(weekDates));
      }
    } else {
      setMeetings(generateSeedData(weekDates));
    }

    return () => clearInterval(interval);
  }, []);

  // Sync meetings with localStorage
  useEffect(() => {
    if (mounted && meetings.length > 0) {
      localStorage.setItem('atelier-meetings', JSON.stringify(meetings));
    }
  }, [meetings, mounted]);

  // Handle outside clicks for all dropdown panels
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (showInitDropdown && initDropdownRef.current && !initDropdownRef.current.contains(e.target as Node) && !initInputRef.current?.contains(e.target as Node)) {
        setShowInitDropdown(false);
      }
      if (showPartDropdown && partDropdownRef.current && !partDropdownRef.current.contains(e.target as Node) && !partInputRef.current?.contains(e.target as Node)) {
        setShowPartDropdown(false);
      }
      if (isFilterDropdownOpen && filterDropdownRef.current && !filterDropdownRef.current.contains(e.target as Node)) {
        setIsFilterDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showInitDropdown, showPartDropdown, isFilterDropdownOpen]);

  // Generate 6 default seed meetings for this week
  const generateSeedData = (dates: Date[]): Meeting[] => {
    return [
      {
        id: "seed-1",
        initiator: "Дима",
        participants: ["Ксения", "Аня"],
        date: formatDateString(dates[0]), // Понедельник
        startTime: "11:00",
        duration: 60,
        description: "Отбор кадров для лукбука новой осенней коллекции",
        category: "Фотосессии",
      },
      {
        id: "seed-2",
        initiator: "Аня",
        participants: ["Дима"],
        date: formatDateString(dates[1]), // Вторник
        startTime: "14:00",
        duration: 45,
        description: "Рекламные ставки WB и анализ конкурентов в топ-категориях",
        category: "Маркетинг",
      },
      {
        id: "seed-3",
        initiator: "Павел",
        participants: ["Катя", "Лена"],
        date: formatDateString(dates[2]), // Среда
        startTime: "15:00",
        duration: 90,
        description: "Обсуждение лекал и посадки платья-комбинации из шелка",
        category: "Производство",
      },
      {
        id: "seed-4",
        initiator: "Лена",
        participants: ["Влад", "Игорь"],
        date: formatDateString(dates[3]), // Четверг
        startTime: "13:00",
        duration: 60,
        description: "Созвон с фабрикой в Стамбуле, закупка фурнитуры и кружева",
        category: "Закупки",
      },
      {
        id: "seed-5",
        initiator: "Маша",
        participants: ["Аня", "Полина"],
        date: formatDateString(dates[4]), // Пятница
        startTime: "10:30",
        duration: 45,
        description: "Сетка постов в Telegram и Инстаграм, согласование Reels",
        category: "SMM",
      },
      {
        id: "seed-6",
        initiator: "Игорь",
        participants: ["Павел"],
        date: formatDateString(dates[4]), // Пятница
        startTime: "16:00",
        duration: 30,
        description: "Срочный статус по таможне: задержка партии тканей из Турции",
        category: "Логистика",
      }
    ];
  };

  // Helper to get avatar styles from dynamic list
  const getAvatar = (name: string) => {
    const matched = employees.find(e => e.name.toLowerCase() === name.trim().toLowerCase());
    if (matched) return matched;

    // Dynamic avatar mapping
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const styles = [
      { name, role: "Внешний контакт", department: "Внешние", avatarColor: "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]" },
      { name, role: "Внешний контакт", department: "Внешние", avatarColor: "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]" },
      { name, role: "Внешний контакт", department: "Внешние", avatarColor: "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]" },
      { name, role: "Внешний контакт", department: "Внешние", avatarColor: "bg-[#E6F7FA] text-[#2C808D] border-[#CCF0F5]" },
      { name, role: "Внешний контакт", department: "Внешние", avatarColor: "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]" },
    ];
    return styles[hash % styles.length];
  };

  // Dynamically register new employee if doesn't exist
  const getOrRegisterEmployee = (name: string, currentList: Employee[]): { employee: Employee, list: Employee[], isNew: boolean } => {
    const trimmed = name.trim();
    if (!trimmed) return { employee: INITIAL_EMPLOYEES[0], list: currentList, isNew: false };

    const found = currentList.find(e => e.name.toLowerCase() === trimmed.toLowerCase());
    if (found) return { employee: found, list: currentList, isNew: false };

    const capitalized = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    const hash = capitalized.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const colors = [
      "bg-[#FDE8F7] text-[#C44D93] border-[#F7C6E7]",
      "bg-[#ECE2F7] text-[#8E6FA3] border-[#DEC9F5]",
      "bg-[#E6F0FA] text-[#2B6CB0] border-[#CCE0F5]",
      "bg-[#E6F7FA] text-[#2C808D] border-[#CCF0F5]",
      "bg-[#FFF0E6] text-[#B85C14] border-[#FFE0CC]"
    ];

    const newEmp: Employee = {
      name: capitalized,
      role: "Внешний контакт",
      department: "Внешние",
      avatarColor: colors[hash % colors.length]
    };

    const updatedList = [...currentList, newEmp];
    return { employee: newEmp, list: updatedList, isNew: true };
  };

  // Suggestion filters
  const handleInitiatorChange = (val: string) => {
    setInitiator(val);
    if (!val) {
      setInitSuggestions([]);
      return;
    }
    const filtered = employees.filter(emp =>
      emp.name.toLowerCase().includes(val.toLowerCase())
    );
    setInitSuggestions(filtered);
    setShowInitDropdown(true);
  };

  const handleParticipantInputChange = (val: string) => {
    setParticipantInput(val);
    if (!val) {
      setPartSuggestions([]);
      return;
    }
    const filtered = employees.filter(emp =>
      emp.name.toLowerCase().includes(val.toLowerCase()) &&
      !participants.some(p => p.toLowerCase() === emp.name.toLowerCase()) &&
      emp.name.toLowerCase() !== initiator.toLowerCase()
    );
    setPartSuggestions(filtered);
    setShowPartDropdown(true);
  };

  const addParticipant = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    const capitalizedName = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);

    if (capitalizedName.toLowerCase() === initiator.toLowerCase()) {
      setErrorMessage("Инициатор встречи не может быть в списке участников.");
      return;
    }

    if (participants.some(p => p.toLowerCase() === capitalizedName.toLowerCase())) {
      setErrorMessage(`${capitalizedName} уже добавлен во встречу.`);
      return;
    }

    setParticipants([...participants, capitalizedName]);
    setParticipantInput('');
    setPartSuggestions([]);
    setShowPartDropdown(false);
  };

  const removeParticipant = (nameToRemove: string) => {
    setParticipants(participants.filter(p => p !== nameToRemove));
  };

  const handleParticipantKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (participantInput.trim()) {
        addParticipant(participantInput);
      }
    }
  };

  const selectSuggestion = (field: 'init' | 'part', employeeName: string) => {
    if (field === 'init') {
      setInitiator(employeeName);
      setShowInitDropdown(false);
      setParticipants(participants.filter(p => p.toLowerCase() !== employeeName.toLowerCase()));
    } else {
      addParticipant(employeeName);
    }
  };

  // Advanced Meeting Topic Parser Utility
  const extractMeetingTopic = (text: string, finalInitiator: string, finalParticipants: string[], parsedCategory: Meeting['category']): string => {
    let cleanText = text;

    // Remove duration patterns
    const durationRegexes = [
      /на?\s*полтора\s*часа/gi,
      /на?\s*полчаса/gi,
      /на?\s*1[.,]5\s*часа/gi,
      /на?\s*1[.,]5\s*ч/gi,
      /на?\s*час/gi,
      /на?\s*\d+\s*(минут|минуты|минуту|мин|часа|часов|час|ч)/gi
    ];
    durationRegexes.forEach(rx => { cleanText = cleanText.replace(rx, ' '); });

    // Remove date patterns
    const dateRegexes = [
      /сегодня/gi,
      /завтра/gi,
      /послезавтра/gi,
      /вчера/gi,
      /в\s*(понедельник|вторник|среду|четверг|пятницу|субботу|воскресенье)/gi,
      /(понедельник|вторник|среда|среду|четверг|пятница|пятницу|суббота|субботу|воскресенье)/gi,
      /в\s*(пн|вт|ср|чт|пт|сб|вс)/gi,
      /\d{1,2}\.\d{1,2}(?:\.\d{2,4})?/g
    ];
    dateRegexes.forEach(rx => { cleanText = cleanText.replace(rx, ' '); });

    // Remove time patterns
    const timeRegexes = [
      /\d{1,2}[:.]\d{2}/g,
      /в\s*\d{1,2}\s*(часов|часа|час|ч)/gi,
      /в\s*\d{1,2}/g
    ];
    timeRegexes.forEach(rx => { cleanText = cleanText.replace(rx, ' '); });

    // Remove names
    const names = [finalInitiator, ...finalParticipants].filter(Boolean);
    names.forEach(name => {
      const escaped = name.replace(/[-\/\^$*+?.()|[\]{}]/g, '\$&');
      const nameRx = new RegExp(`\b${escaped}(?:ом|ем|ой|ей|у|ю|а|я|ами|ями)?\b`, 'gi');
      cleanText = cleanText.replace(nameRx, ' ');
    });

    // Remove connector verbs / Russian noise words
    const noiseRx = /(?:созванивается|созваниваются|встречается|встречаются|обсуждает|обсуждают|договаривается|договариваются|созвон|встреча|митинг|кол|созвониться|встретиться|обсудить|переговорить|поговорить|по|про|о|об|с|и|в|на|для|к|у|свои|текущие)/gi;
    cleanText = cleanText.replace(noiseRx, ' ');

    let finalTopic = cleanText
      .replace(/[:.,\/#!$%\^&\*;:{}=\-_`~()]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (finalTopic) {
      finalTopic = finalTopic.charAt(0).toUpperCase() + finalTopic.slice(1);
    } else {
      const action = parsedCategory === "Производство" ? "пошив и лекала" :
        parsedCategory === "Маркетинг" ? "продвижение и продажи" :
          parsedCategory === "Фотосессии" ? "съемка нового дропа" :
            parsedCategory === "Закупки" ? "выбор тканей и фурнитуры" :
              parsedCategory === "Логистика" ? "поставки и логистика" :
                parsedCategory === "SMM" ? "план контента и постов" : "текущие дела";
      finalTopic = `Обсуждение: ${action}`;
    }
    return finalTopic;
  };

  // AI parsing logic
  const handleAIMagic = () => {
    if (!aiInput.trim()) {
      setAiFeedback({ type: 'error', text: 'Пожалуйста, введите текст встречи.' });
      return;
    }

    setAiFeedback(null);
    setErrorMessage(null);

    const text = aiInput;
    const normalized = text.toLowerCase().trim();

    // Mapping of employees common forms to nominative
    const nameMapping: { [key: string]: string } = {
      "паша": "Павел", "павел": "Павел", "павлом": "Павел", "павлу": "Павел", "пашей": "Павел",
      "аня": "Аня", "аню": "Аня", "аней": "Аня", "ане": "Аня", "анна": "Аня", "анной": "Аня",
      "дима": "Дима", "диму": "Дима", "димой": "Дима", "диме": "Дима", "дмитрий": "Дима", "дмитрием": "Дима",
      "катя": "Катя", "катей": "Катя", "катю": "Катя", "кате": "Катя", "екатерина": "Катя", "екатериной": "Катя",
      "ксюша": "Ксения", "ксюшу": "Ксения", "ксюшей": "Ксения", "ксения": "Ксения", "ксеней": "Ксения", "ксю": "Ксения",
      "влад": "Влад", "владом": "Влад", "владу": "Влад", "владислав": "Влад",
      "лена": "Лена", "лену": "Лена", "леной": "Лена", "лене": "Лена", "елена": "Лена", "еленой": "Лена",
      "маша": "Маша", "машу": "Маша", "машей": "Маша", "маше": "Маша", "мария": "Маша", "марией": "Маша",
      "игорь": "Игорь", "игорем": "Игорь", "игорю": "Игорь",
      "ольга": "Ольга", "ольгой": "Ольга", "ольгу": "Ольга", "ольге": "Ольга", "оля": "Ольга", "олей": "Ольга", "олю": "Ольга",
      "саша": "Саша", "сашей": "Саша", "сашу": "Саша", "саше": "Саша", "александр": "Саша", "александром": "Саша",
      "никита": "Никита", "никитой": "Никита", "никиту": "Никита", "никите": "Никита",
      "наташа": "Наташа", "наташей": "Наташа", "наташу": "Наташа", "наташе": "Наташа", "наталья": "Наташа",
      "денис": "Денис", "денисом": "Денис", "денису": "Денис",
      "соня": "Соня", "соней": "Соня", "соню": "Соня", "соне": "Соня", "софия": "Соня",
      "рита": "Рита", "ритой": "Рита", "риту": "Рита", "рите": "Рита",
      "артем": "Артем", "артемом": "Артем", "артему": "Артем",
      "юля": "Юля", "юлей": "Юля", "юлю": "Юля", "юле": "Юля", "юлия": "Юля",
      "даша": "Даша", "дашей": "Даша", "дашу": "Даша", "даше": "Даша", "дарья": "Даша",
      "кирилл": "Кирилл", "кириллом": "Кирилл", "кириллу": "Кирилл",
      "миша": "Михаил", "михаил": "Михаил", "мишей": "Михаил", "михаилом": "Михаил",
      "полина": "Полина", "полиной": "Полина", "полину": "Полина",
      "лина": "Алина", "алина": "Алина", "алиной": "Алина",
      "кристина": "Кристина", "кристиной": "Кристина",
      "даня": "Даниил", "даниил": "Даниил", "даниилом": "Даниил",
      "линей": "Алина", "лизу": "Лиза", "лиза": "Лиза", "лизой": "Лиза",
      "таня": "Татьяна", "татьяна": "Татьяна", "татьяной": "Татьяна",
      "лара": "Лариса", "лариса": "Лариса", "ларисой": "Лариса",
      "марина": "Марина", "мариной": "Марина",
      "света": "Светлана", "светлана": "Светлана", "светланой": "Светлана",
      "галя": "Галина", "галина": "Галина", "галиной": "Галина",
      "семен": "Семен", "семеном": "Семен",
      "егор": "Егор", "егором": "Егор",
      "вадим": "Вадим", "вадимом": "Вадим",
      "олег": "Олег", "олегом": "Олег",
      "гриша": "Григорий", "григорий": "Григорий", "григорием": "Григорий",
      "ника": "Вероника", "вероника": "Вероника", "вероникой": "Вероника",
      "олеся": "Олеся", "олесей": "Олеся",
      "элина": "Элина", "элиной": "Элина",
      "стас": "Стас", "стасом": "Стас",
      "ира": "Ирина", "ирина": "Ирина", "ириной": "Ирина",
      "артур": "Артур", "артуром": "Артур",
      "тима": "Тимофей", "тимофей": "Тимофей", "тимофеем": "Тимофей",
      "макс": "Максим", "максим": "Максим", "максимом": "Максим",
      "алена": "Алена", "аленой": "Алена",
      "тоша": "Антон", "антон": "Антон", "антоном": "Антон",
      "зоя": "Зоя", "зоей": "Зоя",
      "оксана": "Оксана", "оксаной": "Оксана",
      "сережа": "Сергей", "сергей": "Сергей", "сергеем": "Сергей",
      "юра": "Юрий", "юрий": "Юрий", "юрием": "Юрий",
      "вика": "Вика", "вику": "Вика", "викой": "Вика", "виктория": "Вика",
      "рома": "Роман", "роман": "Роман", "романом": "Роман",
      "инна": "Инна", "инной": "Инна",
      "федя": "Федор", "федор": "Федор", "федором": "Федор",
      "андрюша": "Андрей", "андрей": "Андрей", "андреем": "Андрей",
      "степа": "Степан", "степан": "Степан", "степаном": "Степан",
      "женя": "Евгений", "евгений": "Евгений", "евгением": "Евгений"
    };

    const normalizeRussianName = (name: string): string => {
      const lower = name.toLowerCase();
      if (nameMapping[lower]) return nameMapping[lower];

      if (lower.endsWith("вой") || lower.endsWith("ной") || lower.endsWith("мой") || lower.endsWith("той") || lower.endsWith("сой")) {
        return name.slice(0, -2) + "а";
      }
      if (lower.endsWith("ой") || lower.endsWith("ей")) {
        return name.slice(0, -2) + (lower.endsWith("ей") ? "я" : "а");
      }
      if (lower.endsWith("ом") || lower.endsWith("ем")) {
        return name.slice(0, -2) + (lower.endsWith("ем") ? "ей" : "");
      }
      if (lower.endsWith("у") || lower.endsWith("ю")) {
        return name.slice(0, -1) + (lower.endsWith("ю") ? "я" : "а");
      }
      if (lower.endsWith("а") || lower.endsWith("я")) {
        return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
      }
      return name.charAt(0).toUpperCase() + name.slice(1);
    };

    // Duration extraction
    let parsedDuration = 30;
    if (normalized.includes("полтора часа") || normalized.includes("1.5 часа") || normalized.includes("1,5 часа") || normalized.includes("90 мин")) {
      parsedDuration = 90;
    } else if (normalized.includes("час") && !normalized.includes("часа") && !normalized.includes("часов")) {
      parsedDuration = 60;
    } else if (normalized.includes("два часа") || normalized.includes("2 часа")) {
      parsedDuration = 120;
    } else {
      const minMatch = normalized.match(/на?\s*(\d+)\s*(минут|минуты|мин|часа|часов|час|ч)/);
      if (minMatch) {
        parsedDuration = parseInt(minMatch[1], 10);
      } else {
        const hrMatch = normalized.match(/на?\s*(\d+)\s*(час|ч)/);
        if (hrMatch) {
          parsedDuration = parseInt(hrMatch[1], 10) * 60;
        }
      }
    }

    // Date extraction
    const now = new Date();
    let parsedDate = new Date(now);

    if (normalized.includes("сегодня")) {
      parsedDate = new Date(now);
    } else if (normalized.includes("завтра")) {
      const tomorrow = new Date(now);
      tomorrow.setDate(now.getDate() + 1);
      parsedDate = tomorrow;
    } else if (normalized.includes("послезавтра")) {
      const afterTomorrow = new Date(now);
      afterTomorrow.setDate(now.getDate() + 2);
      parsedDate = afterTomorrow;
    } else {
      const daysMap: { [key: string]: number } = {
        "понедельник": 1, "пн": 1,
        "вторник": 2, "вт": 2,
        "сред": 3, "ср": 3,
        "четверг": 4, "чт": 4,
        "пятниц": 5, "пт": 5,
        "суббот": 6, "сб": 6,
        "воскрес": 0, "вс": 0
      };

      let foundDay = false;
      for (const key of Object.keys(daysMap)) {
        if (normalized.includes(key)) {
          const targetDay = daysMap[key];
          const currentDay = now.getDay();
          let diff = targetDay - currentDay;
          if (diff < 0) {
            diff += 7;
          }
          const target = new Date(now);
          target.setDate(now.getDate() + diff);
          parsedDate = target;
          foundDay = true;
          break;
        }
      }

      if (!foundDay) {
        const dotMatch = normalized.match(/(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?/);
        if (dotMatch) {
          const d = parseInt(dotMatch[1], 10);
          const m = parseInt(dotMatch[2], 10) - 1;
          const y = dotMatch[3] ? parseInt(dotMatch[3], 10) : now.getFullYear();
          const fullY = y < 100 ? 2000 + y : y;
          parsedDate = new Date(fullY, m, d);
        } else {
          const rusMonths = ["январ", "феврал", "март", "апрел", "ма", "июн", "июл", "август", "сентябр", "октябр", "ноябр", "декабр"];
          for (let m = 0; m < rusMonths.length; m++) {
            if (normalized.includes(rusMonths[m])) {
              const dMatch = normalized.match(new RegExp(`(\d{1,2})\s*${rusMonths[m]}`));
              if (dMatch) {
                const dayVal = parseInt(dMatch[1], 10);
                parsedDate = new Date(now.getFullYear(), m, dayVal);
                break;
              }
            }
          }
        }
      }
    }

    // Time extraction
    let parsedTime = "12:00";
    const timeMatch = normalized.match(/(?:в|на)?\s*(\d{1,2})[:.](\d{2})/);
    if (timeMatch) {
      const h = timeMatch[1].padStart(2, '0');
      const m = timeMatch[2];
      parsedTime = `${h}:${m}`;
    } else {
      const hourOnlyMatch = normalized.match(/(?:в|на)\s*(\d{1,2})\s*(?:час|ч|$|\s)/);
      if (hourOnlyMatch) {
        const h = parseInt(hourOnlyMatch[1], 10);
        if (h >= 0 && h < 24) {
          parsedTime = `${String(h).padStart(2, '0')}:00`;
        }
      }
    }

    // Extract names
    const cleanPunctuation = normalized.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, " ");
    const words = cleanPunctuation.split(/\s+/);
    const foundNames: string[] = [];
    const seenNames = new Set<string>();

    for (const w of words) {
      if (nameMapping[w]) {
        const std = nameMapping[w];
        if (!seenNames.has(std)) {
          foundNames.push(std);
          seenNames.add(std);
        }
      }
    }

    if (foundNames.length < 2) {
      const rawWords = text.trim().split(/\s+/);
      for (const rw of rawWords) {
        const cleaned = rw.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
        if (cleaned.length > 2 && cleaned[0] === cleaned[0].toUpperCase() && cleaned[0] !== cleaned[0].toLowerCase()) {
          const lower = cleaned.toLowerCase();
          const std = nameMapping[lower] || cleaned;
          const filterKeywords = ["понедельник", "вторник", "среду", "четверг", "пятницу", "субботу", "воскресенье", "сегодня", "завтра", "послезавтра", "ии", "магия"];
          if (!seenNames.has(std) && !filterKeywords.includes(lower)) {
            foundNames.push(std);
            seenNames.add(std);
          }
        }
      }
    }

    const finalInitiator = foundNames[0] ? normalizeRussianName(foundNames[0]) : "";
    const finalParticipants = foundNames.slice(1).map(normalizeRussianName);

    // Category/Context extraction
    let parsedCategory: Meeting['category'] = "Другое";
    const categoryKeywords: { cat: Meeting['category']; keys: string[] }[] = [
      { cat: "Производство", keys: ["лекал", "пошив", "ткань", "фабрик", "плать", "лекала", "конструктор", "цех", "образцы", "примерк", "лекалам"] },
      { cat: "Маркетинг", keys: ["marketing", "реклам", "ставки", "wb", "wildberries", "трафик", "бюджет", "продвижен", "аналитика", "competit"] },
      { cat: "Фотосессии", keys: ["фотосесс", "лукбук", "съемк", "кадр", "модел", "студи", "референс", "фотограф", "фотки"] },
      { cat: "Закупки", keys: ["закуп", "байер", "фурнитур", "заказать", "шелк", "хлопок", "турци", "китай", "поставщик"] },
      { cat: "Логистика", keys: ["карго", "таможн", "доставк", "груз", "логист", "поставк", "коробк", "транспорт"] },
      { cat: "SMM", keys: ["пост", "инста", "телеграм", "tg", "reels", "рилс", "сторис", "сетка", "контент", "копирайт", "публикац"] }
    ];

    for (const ck of categoryKeywords) {
      if (ck.keys.some(key => normalized.includes(key))) {
        parsedCategory = ck.cat;
        break;
      }
    }

    // Smart Topic Extraction
    const finalDescription = extractMeetingTopic(text, finalInitiator, finalParticipants, parsedCategory);

    // Apply values to manual form states
    if (finalInitiator) setInitiator(finalInitiator);
    setParticipants(finalParticipants);
    setParticipantInput('');
    setMeetingDate(formatDateString(parsedDate));
    setStartTime(parsedTime);
    setDuration(String(parsedDuration));
    setDescription(finalDescription);
    setCategory(parsedCategory);

    // Trigger pulse visual feedback
    setHighlightPulse(true);
    setTimeout(() => setHighlightPulse(false), 2000);

    const formattedDateObj = formatDateReadable(formatDateString(parsedDate));
    const isToday = formatDateString(parsedDate) === formatDateString(new Date());
    const dateLabel = isToday ? "сегодня" : `${formattedDateObj.dayMonth} (${formattedDateObj.weekday.toLowerCase()})`;

    const peopleList = finalParticipants.length > 0
      ? `созванивается с ${finalParticipants.join(', ')}`
      : 'созывает встречу';

    setAiFeedback({
      type: 'success',
      text: `Распознано: ${finalInitiator || 'Кто-то'} ${peopleList} в ${parsedTime} на ${parsedDuration} мин (${dateLabel}). Тема: «${finalDescription}». Форма заполнена.`
    });

    confetti({
      particleCount: 30,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ['#8E6FA3', '#C44D93']
    });
    confetti({
      particleCount: 30,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ['#8E6FA3', '#C44D93']
    });
  };

  // Helper to parse time string HH:MM to total minutes
  const timeToMinutes = (timeStr: string): number => {
    const [h, m] = timeStr.split(':').map(Number);
    return h * 60 + m;
  };

  // Format minutes back to HH:MM
  const minutesToTime = (totalMin: number): string => {
    const h = Math.floor(totalMin / 60) % 24;
    const m = totalMin % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  };

  // Simulated activity generator
  const handleSimulateActivity = () => {
    setErrorMessage(null);
    setSuccessMessage(null);

    const tasksTemplates: { category: Meeting['category']; tasks: string[] }[] = [
      {
        category: "SMM",
        tasks: [
          "Обсуждение сценариев Reels для осенней коллекции",
          "Сетка постов в Telegram и Инстаграм на следующую неделю",
          "Согласование контент-плана для новой линейки платьев",
          "Ревью статистики просмотров Shorts и TikTok"
        ]
      },
      {
        category: "Производство",
        tasks: [
          "Примерка опытного образца демисезонного пальто",
          "Обсуждение лекал и посадки платья-комбинации",
          "Ревью брака ткани из новой партии трикотажа",
          "Утверждение фурнитуры и молний для пуховиков"
        ]
      },
      {
        category: "Маркетинг",
        tasks: [
          "Анализ ДРР рекламы на WB и Ozon за неделю",
          "Корректировка ставок по ключевым фразам на WB",
          "Подготовка ТЗ для блогеров на интеграцию в Telegram",
          "Обсуждение бюджета на продвижение зимнего дропа"
        ]
      },
      {
        category: "Закупки",
        tasks: [
          "Созвон с фабрикой в Стамбуле: закупка кружева и пряжи",
          "Анализ коммерческих предложений поставщиков шелка",
          "Утверждение спецификации заказа на производство",
          "Переговоры по стоимости сырья для новой коллекции"
        ]
      },
      {
        category: "Логистика",
        tasks: [
          "Созвон по статусу растаможки карго из Турции",
          "Сверка остатков на складе и маркетплейсах",
          "Расчет стоимости авиадоставки образцов ткани",
          "Решение проблемы с задержкой контейнера в порту"
        ]
      }
    ];

    const currentWeek = getWeekDates(currentWeekBaseDate);
    const simulatedMeetings: Meeting[] = [];
    let successfulCount = 0;

    for (let attempts = 0; attempts < 60 && successfulCount < 3; attempts++) {
      const idx1 = Math.floor(Math.random() * employees.length);
      const emp1 = employees[idx1].name;

      const numParticipants = 1 + Math.floor(Math.random() * 3);
      const selectedParts: string[] = [];
      while (selectedParts.length < numParticipants) {
        const idx = Math.floor(Math.random() * employees.length);
        const name = employees[idx].name;
        if (name !== emp1 && !selectedParts.includes(name)) {
          selectedParts.push(name);
        }
      }

      // Only simulate meetings on weekdays (Monday to Friday, indices 0 to 4 of currentWeek)
      const randomDay = currentWeek[Math.floor(Math.random() * 5)];
      const dateStr = formatDateString(randomDay);

      const hours = 9 + Math.floor(Math.random() * 9);
      const minutes = Math.random() > 0.5 ? "00" : "30";
      const timeStr = `${String(hours).padStart(2, '0')}:${minutes}`;

      const durations = [30, 45, 60, 90];
      const durationVal = durations[Math.floor(Math.random() * durations.length)];

      const tempGroup = tasksTemplates[Math.floor(Math.random() * tasksTemplates.length)];
      const descriptionVal = tempGroup.tasks[Math.floor(Math.random() * tempGroup.tasks.length)];

      const startMin = timeToMinutes(timeStr);
      const endMin = startMin + durationVal;

      let conflict = false;
      const allMeetings = [...meetings, ...simulatedMeetings];

      const allSimulatedPeople = [emp1, ...selectedParts];

      for (const meet of allMeetings) {
        if (meet.date !== dateStr) continue;

        const meetStart = timeToMinutes(meet.startTime);
        const meetEnd = meetStart + meet.duration;
        const timeOverlap = (startMin < meetEnd) && (endMin > meetStart);

        if (timeOverlap) {
          const meetPeople = [meet.initiator, ...(meet.participants || [])].map(p => p.toLowerCase());
          const hasOverlapPerson = allSimulatedPeople.some(p => meetPeople.includes(p.toLowerCase()));

          if (hasOverlapPerson) {
            conflict = true;
            break;
          }
        }
      }

      if (!conflict) {
        simulatedMeetings.push({
          id: `sim-meet-${Date.now()}-${successfulCount}`,
          initiator: emp1,
          participants: selectedParts,
          date: dateStr,
          startTime: timeStr,
          duration: durationVal,
          description: descriptionVal,
          category: tempGroup.category
        });
        successfulCount++;
      }
    }

    if (successfulCount > 0) {
      const updatedMeetings = [...meetings, ...simulatedMeetings].sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
      });
      setMeetings(updatedMeetings);

      setSuccessMessage(`Симуляция активности: создано встреч: ${successfulCount}.`);

      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.85 },
        colors: ['#8E6FA3', '#C44D93', '#FAF7FC']
      });

      setTimeout(() => setSuccessMessage(null), 5000);
    } else {
      setErrorMessage("Не удалось найти свободный слот для симуляции встреч.");
    }
  };

  // Check Overlaps & Save
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const initName = initiator.trim();

    if (!initName) {
      setErrorMessage("Укажите имя инициатора встречи.");
      return;
    }

    if (participants.length === 0) {
      setErrorMessage("Выберите хотя бы одного участника встречи.");
      return;
    }

    if (participants.some(p => p.toLowerCase() === initName.toLowerCase())) {
      setErrorMessage("Инициатор встречи не может быть в списке участников.");
      return;
    }

    if (!meetingDate) {
      setErrorMessage("Выберите дату встречи.");
      return;
    }

    // Confirmation check for weekend meetings (0 = Sunday, 6 = Saturday)
    const [y, m, d] = meetingDate.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dayOfWeek = dateObj.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      const dayName = dayOfWeek === 6 ? "субботу" : "воскресенье";
      if (!confirm(`Вы точно хотите создать встречу в ${dayName}? В выходные дни это считается переработкой.`)) {
        return;
      }
    }

    if (!startTime) {
      setErrorMessage("Выберите время начала встречи.");
      return;
    }

    const parsedDuration = parseInt(duration, 10);
    if (isNaN(parsedDuration) || parsedDuration <= 0) {
      setErrorMessage("Укажите длительность встречи.");
      return;
    }

    const newStart = timeToMinutes(startTime);
    const newEnd = newStart + parsedDuration;

    const allBookingPeople = [initName, ...participants].map(p => p.toLowerCase());

    let conflictFound = false;
    let conflictDetails = "";

    for (const meet of meetings) {
      if (meet.date !== meetingDate) continue;

      const meetStart = timeToMinutes(meet.startTime);
      const meetEnd = meetStart + meet.duration;
      const overlap = (newStart < meetEnd) && (newEnd > meetStart);

      if (overlap) {
        const meetPeople = [meet.initiator, ...(meet.participants || [])].map(p => p.toLowerCase());
        const busyPeople = allBookingPeople.filter(p => meetPeople.includes(p));

        if (busyPeople.length > 0) {
          conflictFound = true;
          const formattedMeetStart = meet.startTime;
          const formattedMeetEnd = minutesToTime(meetStart + meet.duration);

          const busyNames = busyPeople.map(p => {
            if (p === initName.toLowerCase()) return initName;
            return participants.find(part => part.toLowerCase() === p) || p;
          });

          if (busyNames.length === 1) {
            conflictDetails = `${busyNames[0]} занят(а) с ${formattedMeetStart} до ${formattedMeetEnd} на встрече: «${meet.description}».`;
          } else {
            conflictDetails = `Несколько участников (${busyNames.join(', ')}) заняты с ${formattedMeetStart} до ${formattedMeetEnd} на встрече: «${meet.description}».`;
          }
          break;
        }
      }
    }

    if (conflictFound) {
      setErrorMessage(conflictDetails);
      return;
    }

    // Dynamic Employee Check & Add
    let currentEmpList = [...employees];
    const initReg = getOrRegisterEmployee(initName, currentEmpList);
    currentEmpList = initReg.list;

    const registeredParticipants: string[] = [];
    const newAddedNames: string[] = [];

    participants.forEach(p => {
      const reg = getOrRegisterEmployee(p, currentEmpList);
      currentEmpList = reg.list;
      registeredParticipants.push(reg.employee.name);
      if (reg.isNew) {
        newAddedNames.push(reg.employee.name);
      }
    });

    setEmployees(currentEmpList);
    localStorage.setItem('atelier-employees', JSON.stringify(currentEmpList));

    const finalInitiatorName = initReg.employee.name;

    // Success - add meeting
    const newMeeting: Meeting = {
      id: `meet-${Date.now()}`,
      initiator: finalInitiatorName,
      participants: registeredParticipants,
      date: meetingDate,
      startTime,
      duration: parsedDuration,
      description: description.trim() || "Рабочее обсуждение деталей",
      category
    };

    const updatedMeetings = [...meetings, newMeeting].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
    });

    setMeetings(updatedMeetings);

    // Clear form
    setInitiator('');
    setParticipants([]);
    setParticipantInput('');
    setDescription('');
    setAiInput('');
    setAiFeedback(null);

    let contactToast = "";
    const allNews = [...(initReg.isNew ? [finalInitiatorName] : []), ...newAddedNames];
    if (allNews.length > 0) {
      contactToast = ` Добавлены новые контакты: ${allNews.join(', ')}.`;
    }

    setSuccessMessage(`Встреча успешно забронирована: ${finalInitiatorName} и ${registeredParticipants.join(', ')} в ${newMeeting.startTime}.${contactToast}`);

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#8E6FA3', '#C44D93', '#E5DDF0', '#FAF7FC']
    });

    setTimeout(() => {
      setSuccessMessage(null);
    }, 6000);
  };

  // Reset Calendar to factory seed data & reset employees
  const handleReset = () => {
    if (confirm("Сбросить календарь и вернуть базовые встречи? Все изменения будут удалены.")) {
      const weekDates = getWeekDates(new Date());
      const seedData = generateSeedData(weekDates);
      setMeetings(seedData);
      setEmployees(INITIAL_EMPLOYEES);

      localStorage.setItem('atelier-meetings', JSON.stringify(seedData));
      localStorage.setItem('atelier-employees', JSON.stringify(INITIAL_EMPLOYEES));

      setErrorMessage(null);
      setSuccessMessage("Календарь и список сотрудников сброшены к базовым настройкам.");
      setTimeout(() => setSuccessMessage(null), 5000);

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#8E6FA3', '#C44D93', '#FAF7FC']
      });
    }
  };

  // Cancel/Delete Meeting
  const handleDeleteMeeting = (id: string, label: string) => {
    if (confirm(`Отменить встречу "${label}"?`)) {
      setMeetings(meetings.filter(m => m.id !== id));
      setSuccessMessage("Встреча успешно отменена.");
      setTimeout(() => setSuccessMessage(null), 4000);
    }
  };

  // Week navigation handlers
  const handlePrevWeek = () => {
    const prev = new Date(currentWeekBaseDate);
    prev.setDate(prev.getDate() - 7);
    setCurrentWeekBaseDate(prev);
  };

  const handleNextWeek = () => {
    const next = new Date(currentWeekBaseDate);
    next.setDate(next.getDate() + 7);
    setCurrentWeekBaseDate(next);
  };

  // Scroll to today's date block in the timeline
  const scrollToToday = () => {
    setCurrentWeekBaseDate(new Date());
    setTimeout(() => {
      const todayStr = formatDateString(new Date());
      const todayElement = document.getElementById(`day-timeline-${todayStr}`);
      if (todayElement) {
        todayElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  // Filter meetings logic
  const filteredMeetings = selectedEmployeeFilter
    ? meetings.filter(m =>
      m.initiator.toLowerCase() === selectedEmployeeFilter.toLowerCase() ||
      (m.participants || []).some(p => p.toLowerCase() === selectedEmployeeFilter.toLowerCase())
    )
    : meetings;

  // Group filtered meetings by day of the current week
  const weekDates = getWeekDates(currentWeekBaseDate);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF7FC]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#8E6FA3] border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-[#5D476B] font-display text-sm tracking-widest uppercase">Ателье Встреч загружается...</p>
        </div>
      </div>
    );
  }

  // Get departments unique values
  const uniqueDepts = Array.from(new Set(employees.filter(e => e.department !== "Внешние").map(e => e.department)));
  if (employees.some(e => e.department === "Внешние")) {
    uniqueDepts.push("Внешние");
  }

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="relative mb-10 pb-8 border-b border-[#E5DDF0] text-center md:text-left flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-4">
          {/* Fashion Clothing Tag Styling */}
          <div className="inline-flex flex-col items-center md:items-start bg-white border border-dashed border-[#8E6FA3]/50 px-6 py-4 rounded-sm rotate-[-1deg] shadow-[2px_6px_20px_rgba(142,111,163,0.06)] relative border-spacing-1 shrink-0 select-none">
            {/* Thread holes */}
            <div className="absolute top-2 left-2 w-1.5 h-1.5 bg-[#FAF7FC] rounded-full border border-[#E5DDF0]"></div>
            <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#FAF7FC] rounded-full border border-[#E5DDF0]"></div>
            <div className="absolute bottom-2 left-2 w-1.5 h-1.5 bg-[#FAF7FC] rounded-full border border-[#E5DDF0]"></div>
            <div className="absolute bottom-2 right-2 w-1.5 h-1.5 bg-[#FAF7FC] rounded-full border border-[#E5DDF0]"></div>

            <span className="text-[9px] tracking-widest text-[#C44D93] uppercase font-semibold font-mono">ATELIER DE RENCONTRES • EST. 2026</span>
            <h1 className="text-3xl md:text-4xl font-display font-light text-[#2D1B36] tracking-tight mt-1">
              Ателье <span className="font-semibold italic text-[#8E6FA3]">Встреч</span>
            </h1>
          </div>

          <p className="mt-1 text-sm md:text-base text-[#5D476B] max-w-xl font-light">
            Меньше формальностей, больше классных идей!
          </p>
        </div>

        {/* Buttons & Live MSK Clock Widget */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 self-center md:self-end">

          {/* Activity Simulation Button */}
          <button
            onClick={handleSimulateActivity}
            className="px-4 py-2.5 rounded-xl border border-[#E5DDF0] bg-white hover:bg-[#F5E6F0]/40 text-[#8E6FA3] font-semibold text-xs transition-all duration-200 flex items-center gap-2 shadow-sm active:scale-95 cursor-pointer"
            title="Симулировать случайные встречи в свободное время сотрудников"
          >
            <Activity className="w-4 h-4 text-[#8E6FA3]" />
            <span>Симулировать активность</span>
          </button>

          {/* Clock */}
          <div className="bg-white px-5 py-3 rounded-2xl border border-[#E5DDF0] shadow-[0_4px_12px_rgba(142,111,163,0.03)] flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#F5E6F0] text-[#8E6FA3]">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wider text-[#5D476B] font-medium">Время в штабе (MSK)</div>
              <div className="text-xl font-mono font-semibold text-[#2D1B36] tabular-nums tracking-wide">{mskTime}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* TOP ZONE: Smart AI Panel & Booking Form */}
        <div className="lg:col-span-4 space-y-6">

          {/* AI Magic Panel */}
          <div className="bg-white rounded-3xl border border-[#E5DDF0] p-6 shadow-[0_8px_24px_rgba(142,111,163,0.04)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#F5E6F0] to-transparent rounded-full opacity-60 -z-1"></div>

            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-[#8E6FA3]" />
              <h2 className="text-lg font-display font-semibold text-[#2D1B36]">Магия ИИ</h2>
            </div>

            <p className="text-xs text-[#5D476B] mb-4 leading-relaxed">
              Напишите о встрече простым языком (поддерживает склонения имен, несколько человек и гостей).
            </p>

            <div className="space-y-3">
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Пример: Марина созывается с Аней, Димой и Сашей завтра в 15:30 на 45 минут по поводу лукбуков"
                className="w-full h-24 px-4 py-3 text-sm bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-[#2D1B36] placeholder-[#5D476B]/50 focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/20 focus:border-[#8E6FA3] transition-all duration-200 resize-none leading-relaxed"
              />

              <button
                type="button"
                onClick={handleAIMagic}
                className="w-full py-2.5 px-4 rounded-xl text-white font-medium text-sm bg-[#8E6FA3] hover:bg-[#76588A] active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 shadow-md shadow-[#8E6FA3]/10 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Распознать через ИИ
              </button>
            </div>

            {aiFeedback && (
              <div className={`mt-4 p-3 rounded-xl border text-xs leading-relaxed transition-all duration-200 animate-fadeIn ${aiFeedback.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
                  : 'bg-red-50 text-red-800 border-red-100'
                }`}>
                {aiFeedback.text}
              </div>
            )}
          </div>

          {/* Manual Booking Form */}
          <div className={`bg-white rounded-3xl border border-[#E5DDF0] p-6 shadow-[0_8px_24px_rgba(142,111,163,0.04)] transition-all duration-300 ${highlightPulse ? 'ring-4 ring-[#8E6FA3]/30 border-[#8E6FA3] scale-[1.01]' : ''
            }`}>
            <h2 className="text-lg font-display font-semibold text-[#2D1B36] mb-5 pb-3 border-b border-[#E5DDF0]/60 flex items-center justify-between">
              <span>Забронировать встречу</span>
              <span className="text-[10px] font-normal text-[#5D476B]/70 uppercase">Вручную или через ИИ</span>
            </h2>

            <form onSubmit={handleBookingSubmit} className="space-y-4">

              {/* Initiator Input with Custom Autocomplete */}
              <div className="relative">
                <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#C44D93]" />
                  Кто инициатор?
                </label>
                <input
                  ref={initInputRef}
                  type="text"
                  value={initiator}
                  onChange={(e) => handleInitiatorChange(e.target.value)}
                  onFocus={() => setShowInitDropdown(true)}
                  placeholder="Имя сотрудника или гостя..."
                  className="w-full px-4 py-2.5 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-sm text-[#2D1B36] placeholder-[#5D476B]/40 focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/10 focus:border-[#8E6FA3] transition-all"
                  autoComplete="off"
                />

                {/* Suggestions Dropdown */}
                {showInitDropdown && initSuggestions.length > 0 && (
                  <div
                    ref={initDropdownRef}
                    className="absolute top-full left-0 z-30 w-full mt-1 bg-white rounded-xl border border-[#E5DDF0] shadow-lg max-h-48 overflow-y-auto"
                  >
                    {initSuggestions.map((emp) => (
                      <button
                        key={`init-sug-${emp.name}`}
                        type="button"
                        onClick={() => selectSuggestion('init', emp.name)}
                        className="w-full px-4 py-2 hover:bg-[#F5E6F0] text-left text-xs flex items-center gap-2.5 transition-colors border-b border-[#E5DDF0]/30 last:border-b-0 cursor-pointer"
                      >
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${emp.avatarColor}`}>
                          {emp.name.slice(0, 2)}
                        </span>
                        <div className="flex-1">
                          <div className="font-semibold text-[#2D1B36]">{emp.name}</div>
                          <div className="text-[9px] text-[#5D476B]">{emp.role}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Multiple Participants Selection with Tags */}
              <div className="relative">
                <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#C44D93]" />
                  С кем встреча? (Участники)
                </label>

                {/* Selected Participants Chips/Tags */}
                {(participants || []).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-2.5 p-2 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0]/60 max-h-24 overflow-y-auto">
                    {participants.map((p) => {
                      const empObj = getAvatar(p);
                      return (
                        <span
                          key={`tag-${p}`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F5E6F0] border border-[#C44D93]/40 text-xs font-semibold text-[#C44D93] transition-all"
                        >
                          <span className="truncate max-w-[80px]">{p}</span>
                          <button
                            type="button"
                            onClick={() => removeParticipant(p)}
                            className="text-[#C44D93] hover:text-[#76588A] p-0.5 rounded-full hover:bg-[#C44D93]/10 transition-colors"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                )}

                <div className="relative">
                  <input
                    ref={partInputRef}
                    type="text"
                    value={participantInput}
                    onChange={(e) => handleParticipantInputChange(e.target.value)}
                    onKeyDown={handleParticipantKeyDown}
                    onFocus={() => setShowPartDropdown(true)}
                    placeholder="Впишите имя и нажмите Enter..."
                    className="w-full px-4 py-2.5 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-sm text-[#2D1B36] placeholder-[#5D476B]/40 focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/10 focus:border-[#8E6FA3] transition-all"
                    autoComplete="off"
                  />
                  {participantInput.trim() && (
                    <button
                      type="button"
                      onClick={() => addParticipant(participantInput)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-[#8E6FA3] hover:bg-[#76588A] text-white text-[10px] font-semibold rounded-lg shadow-sm"
                    >
                      Добавить
                    </button>
                  )}
                </div>

                {/* Suggestions Dropdown */}
                {showPartDropdown && partSuggestions.length > 0 && (
                  <div
                    ref={partDropdownRef}
                    className="absolute top-full left-0 z-30 w-full mt-1 bg-white rounded-xl border border-[#E5DDF0] shadow-lg max-h-48 overflow-y-auto"
                  >
                    {partSuggestions.map((emp) => (
                      <button
                        key={`part-sug-${emp.name}`}
                        type="button"
                        onClick={() => selectSuggestion('part', emp.name)}
                        className="w-full px-4 py-2 hover:bg-[#F5E6F0] text-left text-xs flex items-center gap-2.5 transition-colors border-b border-[#E5DDF0]/30 last:border-b-0 cursor-pointer"
                      >
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${emp.avatarColor}`}>
                          {emp.name.slice(0, 2)}
                        </span>
                        <div className="flex-1">
                          <div className="font-semibold text-[#2D1B36]">{emp.name}</div>
                          <div className="text-[9px] text-[#5D476B]">{emp.role}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Date Input */}
              <div>
                <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <CalendarIcon className="w-3.5 h-3.5 text-[#C44D93]" />
                  Дата встречи
                </label>
                <input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-sm text-[#2D1B36] focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/10 focus:border-[#8E6FA3] transition-all"
                />
              </div>

              {/* Time & Duration Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C44D93]" />
                    Время начала
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-sm text-[#2D1B36] focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/10 focus:border-[#8E6FA3] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C44D93]" />
                    Длительность
                  </label>
                  <div className="relative">
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full appearance-none px-4 py-2.5 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-sm text-[#2D1B36] focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/10 focus:border-[#8E6FA3] transition-all pr-8"
                    >
                      <option value="15">15 минут</option>
                      <option value="30">30 минут</option>
                      <option value="45">45 минут</option>
                      <option value="60">1 час (60м)</option>
                      <option value="90">1.5 часа (90м)</option>
                      <option value="120">2 часа (120м)</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#5D476B]/60 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Topic Description */}
              <div>
                <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-1.5">
                  Тема встречи
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="О чем будете говорить?"
                  className="w-full px-4 py-2.5 bg-[#FAF7FC] rounded-xl border border-[#E5DDF0] text-sm text-[#2D1B36] placeholder-[#5D476B]/40 focus:outline-none focus:ring-2 focus:ring-[#8E6FA3]/10 focus:border-[#8E6FA3] transition-all"
                />
              </div>

              {/* Category selector */}
              <div>
                <label className="block text-xs font-semibold text-[#5D476B] uppercase tracking-wider mb-2">
                  Раздел / Категория
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["Маркетинг", "Производство", "Фотосессии", "Закупки", "Логистика", "SMM", "Другое"] as Meeting['category'][]).map((catName) => (
                    <button
                      key={`cat-btn-${catName}`}
                      type="button"
                      onClick={() => setCategory(catName)}
                      className={`py-1.5 px-2.5 rounded-lg border text-left text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${category === catName
                          ? `${getCategoryBadgeColor(catName)} border-[#8E6FA3] ring-1 ring-[#8E6FA3]/40 font-semibold`
                          : 'bg-white border-[#E5DDF0] text-[#5D476B] hover:bg-[#FAF7FC]'
                        }`}
                    >
                      {getCategoryIcon(catName)}
                      <span className="truncate">{catName}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl text-white font-medium text-sm bg-[#8E6FA3] hover:bg-[#76588A] active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 shadow-md shadow-[#8E6FA3]/10 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Забронировать встречу
                </button>
              </div>

            </form>
          </div>

          {/* Settings / Reset Box */}
          <div className="bg-white rounded-3xl border border-[#E5DDF0] p-4 text-center">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs text-[#5D476B]/70 hover:text-[#8E6FA3] transition-colors focus:outline-none group cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
              Вернуть базовые настройки
            </button>
          </div>

        </div>

        {/* RIGHT ZONE: Interactive Schedule & Live Filters */}
        <div className="lg:col-span-8 space-y-6">

          {/* Dynamic Notifications Panel */}
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl flex items-start gap-3 shadow-sm">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm">Конфликт времени</h3>
                <p className="text-xs mt-1 leading-relaxed">{errorMessage}</p>
              </div>
            </div>
          )}

          {successMessage && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl flex items-start gap-3 shadow-sm animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm">Встреча добавлена</h3>
                <p className="text-xs mt-1 leading-relaxed">{successMessage}</p>
              </div>
            </div>
          )}

          {/* Smart Nested Filter Panel */}
          <div className="bg-white rounded-3xl border border-[#E5DDF0] p-5 shadow-[0_8px_24px_rgba(142,111,163,0.04)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#8E6FA3]" />
              <span className="font-display font-semibold text-sm text-[#2D1B36]">Фильтры расписания</span>
            </div>

            {/* Custom Nested Filter Dropdown & Scroll to Today Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 w-full md:w-auto">
              {/* Go to Today Button */}
              <button
                type="button"
                onClick={scrollToToday}
                className="px-4 py-2.5 rounded-xl bg-[#F5E6F0] hover:bg-[#E5DDF0]/80 text-[#C44D93] font-semibold text-xs transition-all duration-200 active:scale-95 cursor-pointer shadow-sm flex items-center justify-center gap-1.5 shrink-0"
                title="Прокрутить к сегодняшнему дню в календаре"
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>Сегодня</span>
              </button>

              <div className="relative w-full md:w-80" ref={filterDropdownRef}>
                <label className="text-[10px] text-[#5D476B] uppercase tracking-wider font-semibold block mb-1">
                  Расписание сотрудника:
                </label>

                <button
                  type="button"
                  onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                  className="w-full px-4 py-2.5 bg-[#FAF7FC] hover:bg-[#F5E6F0]/30 rounded-xl border border-[#E5DDF0] text-xs text-[#2D1B36] text-left transition-all flex items-center justify-between cursor-pointer"
                >
                <span className="truncate max-w-[220px]">
                  {selectedEmployeeFilter
                    ? `${selectedEmployeeFilter} (${employees.find(e => e.name.toLowerCase() === selectedEmployeeFilter.toLowerCase())?.role || 'Внешний контакт'})`
                    : `Все сотрудники и гости (${employees.length})`}
                </span>
                <ChevronDown className={`w-4 h-4 text-[#5D476B] transition-transform duration-200 ${isFilterDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Nested Dropdown Panel */}
              {isFilterDropdownOpen && (
                <div className="absolute right-0 z-40 mt-2 w-full md:w-[480px] bg-white rounded-2xl border border-[#E5DDF0] shadow-xl overflow-hidden flex flex-col animate-fadeIn">

                  {/* Search Bar at Top */}
                  <div className="p-3 border-b border-[#E5DDF0]/60 flex items-center gap-2 bg-[#FAF7FC]">
                    <Search className="w-3.5 h-3.5 text-[#5D476B]" />
                    <input
                      type="text"
                      placeholder="Имя, роль или отдел сотрудника..."
                      value={filterSearchQuery}
                      onChange={(e) => setFilterSearchQuery(e.target.value)}
                      className="w-full bg-transparent text-xs text-[#2D1B36] placeholder-[#5D476B]/50 focus:outline-none"
                    />
                  </div>

                  {/* Body columns */}
                  {filterSearchQuery.trim() !== '' ? (
                    // Search Mode: show flat scrollable list
                    <div className="max-h-64 overflow-y-auto p-2">
                      {employees.filter(e =>
                        e.name.toLowerCase().includes(filterSearchQuery.toLowerCase()) ||
                        e.role.toLowerCase().includes(filterSearchQuery.toLowerCase()) ||
                        e.department.toLowerCase().includes(filterSearchQuery.toLowerCase())
                      ).map(emp => (
                        <button
                          key={`search-filter-${emp.name}`}
                          onClick={() => {
                            setSelectedEmployeeFilter(emp.name);
                            setIsFilterDropdownOpen(false);
                            setFilterSearchQuery('');
                          }}
                          className="w-full px-3 py-2 hover:bg-[#F5E6F0] text-left text-xs flex items-center gap-2.5 rounded-lg transition-colors border-b border-[#E5DDF0]/30 last:border-b-0 cursor-pointer"
                        >
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${emp.avatarColor} shrink-0`}>
                            {emp.name.slice(0, 2)}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-[#2D1B36] truncate">{emp.name}</div>
                            <div className="text-[9px] text-[#5D476B] truncate">{emp.role}</div>
                          </div>
                        </button>
                      ))}
                      {employees.filter(e =>
                        e.name.toLowerCase().includes(filterSearchQuery.toLowerCase()) ||
                        e.role.toLowerCase().includes(filterSearchQuery.toLowerCase()) ||
                        e.department.toLowerCase().includes(filterSearchQuery.toLowerCase())
                      ).length === 0 && (
                          <div className="text-center py-6 text-xs text-[#5D476B]">Никого не нашли по данному запросу</div>
                        )}
                    </div>
                  ) : (
                    // Nested Mode: Left column (departments), Right column (employees)
                    <div className="flex divide-x divide-[#E5DDF0]/60 h-64">

                      {/* Left: Department List */}
                      <div className="w-1/2 overflow-y-auto bg-[#FAF7FC]/40 py-2">
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredDept(null)}
                          onClick={() => {
                            setSelectedEmployeeFilter('');
                            setIsFilterDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-2 text-left text-xs font-semibold border-l-2 transition-all cursor-pointer ${selectedEmployeeFilter === '' && hoveredDept === null
                              ? 'border-[#8E6FA3] bg-white text-[#8E6FA3]'
                              : 'border-transparent text-[#5D476B] hover:bg-[#F5E6F0]/40'
                            }`}
                        >
                          Все сотрудники
                        </button>

                        {uniqueDepts.map(dept => (
                          <button
                            key={`dept-btn-${dept}`}
                            type="button"
                            onMouseEnter={() => setHoveredDept(dept)}
                            onClick={() => setHoveredDept(dept)}
                            className={`w-full px-4 py-2 text-left text-xs font-medium border-l-2 transition-all flex items-center justify-between cursor-pointer ${hoveredDept === dept
                                ? 'border-[#8E6FA3] bg-white text-[#8E6FA3] font-semibold'
                                : 'border-transparent text-[#5D476B] hover:bg-[#F5E6F0]/45'
                              }`}
                          >
                            <span>{getDeptEmoji(dept)} {dept}</span>
                            <span className="text-[10px] text-[#C44D93]">({employees.filter(e => e.department === dept).length})</span>
                          </button>
                        ))}
                      </div>

                      {/* Right: Employee List for Hovered/Selected Department */}
                      <div className="w-1/2 overflow-y-auto py-2 bg-white">
                        {hoveredDept ? (
                          <div className="px-1">
                            <div className="px-3 py-1 text-[9px] uppercase tracking-wider text-[#C44D93] font-semibold">
                              Отдел: {hoveredDept}
                            </div>
                            {employees.filter(e => e.department === hoveredDept).map(emp => (
                              <button
                                key={`right-emp-${emp.name}`}
                                onClick={() => {
                                  setSelectedEmployeeFilter(emp.name);
                                  setIsFilterDropdownOpen(false);
                                }}
                                className="w-full px-3 py-2 hover:bg-[#F5E6F0] text-left text-xs flex items-center gap-2.5 rounded-lg transition-colors cursor-pointer"
                              >
                                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border ${emp.avatarColor} shrink-0`}>
                                  {emp.name.slice(0, 1)}
                                </span>
                                <div className="flex-1 min-w-0">
                                  <div className="font-semibold text-[#2D1B36] truncate">{emp.name}</div>
                                  <div className="text-[9px] text-[#5D476B] truncate">{emp.role}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="h-full flex items-center justify-center text-center p-4 text-[#5D476B]/60 text-xs">
                            Выберите отдел в левой колонке
                          </div>
                        )}
                      </div>

                    </div>
                  )}

                </div>
              )}
              </div>
            </div>
          </div>

          {/* Weekly Timeline view */}
          <div className="space-y-6">
            {/* Week Pagination Bar */}
            <div className="bg-white rounded-2xl border border-[#E5DDF0] p-4 flex items-center justify-between shadow-[0_4px_12px_rgba(142,111,163,0.02)]">
              <button
                type="button"
                onClick={handlePrevWeek}
                className="p-2 rounded-xl border border-[#E5DDF0] bg-white hover:bg-[#F5E6F0]/40 text-[#8E6FA3] transition-all cursor-pointer active:scale-95 shadow-sm flex items-center justify-center shrink-0"
                title="Предыдущая неделя"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center">
                <span className="text-[10px] uppercase tracking-wider text-[#5D476B] font-semibold">Выбранный период</span>
                <span className="text-sm font-semibold text-[#2D1B36] mt-0.5 font-display">
                  {weekDates[0] && weekDates[6]
                    ? `${weekDates[0].toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })} – ${weekDates[6].toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}`
                    : 'Загрузка недели...'}
                </span>
              </div>

              <button
                type="button"
                onClick={handleNextWeek}
                className="p-2 rounded-xl border border-[#E5DDF0] bg-white hover:bg-[#F5E6F0]/40 text-[#8E6FA3] transition-all cursor-pointer active:scale-95 shadow-sm flex items-center justify-center shrink-0"
                title="Следующая неделя"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {weekDates.map((dayDate) => {
              const dayStr = formatDateString(dayDate);
              const { dayMonth, weekday } = formatDateReadable(dayStr);

              const dayMeetings = filteredMeetings.filter(m => m.date === dayStr);
              const isToday = dayStr === formatDateString(new Date());

              return (
                <div
                  key={`day-timeline-${dayStr}`}
                  id={`day-timeline-${dayStr}`}
                  className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${isToday
                      ? 'border-[#8E6FA3] ring-1 ring-[#8E6FA3]/20 shadow-[0_12px_28px_rgba(142,111,163,0.06)]'
                      : 'border-[#E5DDF0] shadow-[0_6px_18px_rgba(142,111,163,0.02)] hover:border-[#C44D93]/50'
                    }`}
                >
                  {/* Day Header Banner */}
                  <div className={`px-6 py-4 flex items-center justify-between border-b border-[#E5DDF0]/60 ${isToday ? 'bg-gradient-to-r from-[#F5E6F0]/60 to-white' : 'bg-stone-50/50'
                    }`}>
                    <div className="flex items-center gap-3">
                      <span className={`text-2xl font-semibold tracking-tight ${isToday ? 'text-[#8E6FA3]' : 'text-[#2D1B36]'}`}>
                        {dayMonth}
                      </span>
                      <span className="text-sm font-medium text-[#5D476B] uppercase tracking-wider">
                        {weekday}
                      </span>
                      {isToday && (
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-[#8E6FA3] text-white rounded-full uppercase tracking-wider">
                          Сегодня
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#5D476B]">
                      Встреч: <span className="font-semibold text-[#2D1B36]">{dayMeetings.length}</span>
                    </div>
                  </div>

                  {/* Day Content: Meetings List */}
                  <div className="p-6">
                    {dayMeetings.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {dayMeetings.map((meet) => {
                          const initObj = getAvatar(meet.initiator);
                          const meetStartMin = timeToMinutes(meet.startTime);
                          const meetEndMin = meetStartMin + meet.duration;
                          const formattedEndTime = minutesToTime(meetEndMin);

                          return (
                            <div
                              key={meet.id}
                              className="group relative bg-[#FAF7FC] hover:bg-white rounded-2xl border border-[#E5DDF0]/70 hover:border-[#C44D93] p-5 transition-all duration-300 shadow-[0_2px_8px_rgba(142,111,163,0.01)] hover:shadow-[0_8px_20px_rgba(142,111,163,0.05)] flex flex-col justify-between"
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2 mb-3">
                                  <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-medium flex items-center gap-1.5 ${getCategoryBadgeColor(meet.category)}`}>
                                    {getCategoryIcon(meet.category)}
                                    {meet.category}
                                  </span>

                                  <button
                                    onClick={() => handleDeleteMeeting(meet.id, meet.description)}
                                    className="p-1 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-200 cursor-pointer"
                                    title="Отменить встречу"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <h4 className="font-display font-medium text-sm text-[#2D1B36] mb-3 leading-snug group-hover:text-[#8E6FA3] transition-colors">
                                  {meet.description}
                                </h4>
                              </div>

                              {/* Initiator & All Participants Avatars */}
                              <div className="mt-4 pt-3 border-t border-[#E5DDF0]/40 flex items-center justify-between gap-2 min-w-0">
                                <div className="flex items-center gap-2 min-w-0">
                                  <div className="flex -space-x-2 shrink-0">
                                    {/* Initiator Avatar */}
                                    <div
                                      className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold shadow-sm shrink-0 ${initObj.avatarColor}`}
                                      title={`${initObj.name} (Инициатор - ${initObj.role})`}
                                    >
                                      {initObj.name.slice(0, 1)}
                                    </div>
                                    {/* Participants Avatars */}
                                    {(meet.participants || []).slice(0, 3).map((p) => {
                                      const pObj = getAvatar(p);
                                      return (
                                        <div
                                          key={`meet-${meet.id}-avatar-${p}`}
                                          className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold shadow-sm shrink-0 ${pObj.avatarColor}`}
                                          title={`${pObj.name} (${pObj.role})`}
                                        >
                                          {pObj.name.slice(0, 1)}
                                        </div>
                                      );
                                    })}
                                    {(meet.participants || []).length > 3 && (
                                      <div
                                        className="w-8 h-8 rounded-full border-2 border-white bg-stone-200 text-stone-750 flex items-center justify-center text-[10px] font-bold shadow-sm shrink-0"
                                        title={`Еще ${(meet.participants || []).length - 3} участников`}
                                      >
                                        +{(meet.participants || []).length - 3}
                                      </div>
                                    )}
                                  </div>
                                  <div className="text-[11px] text-[#5D476B] leading-tight min-w-0 truncate">
                                    <span className="font-semibold text-[#2D1B36]">{initObj.name}</span>
                                    <span className="mx-1 text-[#5D476B]/70">➔</span>
                                    <span className="font-semibold text-[#2D1B36] truncate block md:inline" title={(meet.participants || []).join(', ')}>
                                      {(meet.participants || []).length === 1
                                        ? (meet.participants || [])[0]
                                        : `${(meet.participants || []).length} участников`}
                                    </span>
                                  </div>
                                </div>

                                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl bg-white border border-[#E5DDF0] text-[11px] font-medium text-[#2D1B36] shadow-sm tabular-nums shrink-0">
                                  <Clock className="w-3.5 h-3.5 text-[#C44D93]" />
                                  <span>{meet.startTime} – {formattedEndTime}</span>
                                  <span className="text-[9px] text-[#5D476B] font-normal ml-0.5">MSK</span>
                                </div>
                              </div>

                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-10 px-4 text-center border-2 border-dashed border-[#E5DDF0] rounded-2xl bg-[#FAF7FC]/40">
                        <span className="text-3xl mb-2">🧵</span>
                        <h4 className="font-display font-medium text-[#2D1B36] text-sm">
                          {selectedEmployeeFilter
                            ? `У ${selectedEmployeeFilter} нет встреч на этот день`
                            : 'Свободный от встреч день'}
                        </h4>
                        <p className="text-xs text-[#5D476B] mt-1 max-w-xs leading-relaxed">
                          {selectedEmployeeFilter
                            ? 'Сотрудник полностью свободен для глубокой сфокусированной работы.'
                            : 'Время творить, проектировать новые коллекции или отдыхать.'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="mt-16 pt-8 border-t border-[#E5DDF0] text-center text-xs text-[#5D476B] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 Ателье Встреч. Разработано для распределенной fashion-команды.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-[#8E6FA3] transition-colors">Правила стиля</a>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C44D93]"></span>
          <a href="#" className="hover:text-[#8E6FA3] transition-colors">Инструкция по ИИ</a>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C44D93]"></span>
          <span className="text-[#8E6FA3] font-medium">{employees.length} сотрудников на связи</span>
        </div>
      </footer>
    </div>
  );
}
