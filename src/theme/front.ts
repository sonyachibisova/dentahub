/**
 * Палитра и токены нового оформления (папка «фронт»).
 * Значения перенесены 1-в-1 из макетов smiles-start / smiles-auth / smiles-home:
 * шрифт Inter, синий акцент, светло-серый фон и белая «карточка» приложения.
 */
import { interFonts } from './fonts';

export const front = {
  color: {
    blue: '#1d64e8',
    ink: '#111827',
    muted: '#9aa3b2',
    line: '#eef1f6',
    chip: '#eef1f6',
    page: '#eef1f6',
    card: '#fbfcfe',

    // производные из макетов
    softText: '#5b6472', // текст/иконки на светлых подложках
    blueSoft: '#eaf1fd', // подложка синей иконки
    softBg: '#eef1f6', // серая подложка иконки
    ctrl: '#f3f5f9', // кнопки «назад» / «go»
    ctrlHover: '#e9edf4',
    borderHover: '#dce1ea',
    placeholder: '#b6bdca',
    dashed: '#c9d3e4', // пунктирная рамка «сканировать»

    redSoft: '#fdeceb', // плитка «острая боль»
    red: '#e0503f',

    tabIdle: '#c2c9d4',

    white: '#ffffff',

    // статусы загрузки/сложности (перенос из макетов emergency/clinics/tender/result)
    green: '#16a34a',
    amber: '#f59e0b',
    danger: '#ef4444',
    greenSoft: '#e7f4ec',
    greenText: '#127a3a',
    amberSoft: '#fdf3e2',
    amberText: '#b06f0c',
    dangerSoft: '#fdeceb',
    dangerText: '#c0392b',
    star: '#f5b400',

    // подложки и элементы
    field: '#f2f4f8', // поля поиска / textarea
    seg: '#eef1f6', // фон сегмент-переключателя
    tipBg: '#eaf1fd', // подсказка-плашка
    tipText: '#1a4fb0',
    noteBg: '#f5f7fa',
    noteText: '#8b93a1',
    track: '#e5eaf2', // фон прогресс-бара
    slotBorder: '#dfe4ee',
    mapBg: '#e8eef6',
    mapGrid: '#dde5f0',
    heroRound: '#ffd24a', // жёлтая звезда на синем hero
  },

  font: interFonts,

  radius: {
    hero: 24,
    card: 20,
    tile: 20,
    field: 15,
    pill: 20,
    icon: 14,
    ctrl: 12,
  },
} as const;

export type Front = typeof front;
