import { useEffect, useMemo } from 'react';
import { createTheme } from '@mui/material/styles';
import { miniApp, themeParams } from '@tma.js/sdk';
import { useSignal } from '@tma.js/sdk-react';

export function useTelegramTheme() {
  // 1. Инициализация
  useEffect(() => {
    try {
      if (!miniApp.isMounted()) miniApp.mount();
      if (!themeParams.isMounted()) themeParams.mount();
    } catch (e) {
      console.warn('Приложение вне Telegram');
    }
  }, []);

  // 2. Сигналы (ВСЕ переменные из твоего списка)
  const isDark = useSignal(miniApp.isDark);

  const bgColor = useSignal(themeParams.bgColor);
  const secondaryBgColor = useSignal(themeParams.secondaryBgColor);
  const textColor = useSignal(themeParams.textColor);
  const hintColor = useSignal(themeParams.hintColor);
  const linkColor = useSignal(themeParams.linkColor);
  const buttonColor = useSignal(themeParams.buttonColor);
  const buttonTextColor = useSignal(themeParams.buttonTextColor);
  const headerBgColor = useSignal(themeParams.headerBgColor);
  const accentTextColor = useSignal(themeParams.accentTextColor);
  const sectionBgColor = useSignal(themeParams.sectionBgColor);
  const destructiveTextColor = useSignal(themeParams.destructiveTextColor);

  // Новые (Bot API 7.0+)
  const sectionHeaderTextColor = useSignal(themeParams.sectionHeaderTextColor);
  const sectionSeparatorColor = useSignal(themeParams.sectionSeparatorColor);
  const subtitleTextColor = useSignal(themeParams.subtitleTextColor);
  const bottomBarBgColor = useSignal(themeParams.bottomBarBgColor);

  const theme = useMemo(() => {
    // Дефолты (тоже оставил твои, добавил только для новых полей)
    const defaults = {
      bgColor: '#ffffff',
      secondaryBgColor: '#f5f5f5',
      textColor: '#000000',
      hintColor: '#999999',
      linkColor: '#f97316',
      buttonColor: '#f97316',
      buttonTextColor: '#ffffff',
      headerBgColor: '#ffffff',
      accentTextColor: '#f97316',
      sectionBgColor: '#ffffff',
      destructiveTextColor: '#ef4444',

      sectionHeaderTextColor: '#f97316',
      sectionSeparatorColor: '#e0e0e0',
      subtitleTextColor: '#999999',
      bottomBarBgColor: '#ffffff',
    };

    // Собираем объект цветов
    const c = {
      bgColor: bgColor || defaults.bgColor,
      secondaryBgColor: secondaryBgColor || defaults.secondaryBgColor,
      textColor: textColor || defaults.textColor,
      hintColor: hintColor || defaults.hintColor,
      linkColor: linkColor || defaults.linkColor,
      buttonColor: buttonColor || defaults.buttonColor,
      buttonTextColor: buttonTextColor || defaults.buttonTextColor,
      headerBgColor: headerBgColor || defaults.headerBgColor,
      accentTextColor: accentTextColor || defaults.accentTextColor,
      sectionBgColor: sectionBgColor || defaults.sectionBgColor,
      destructiveTextColor: destructiveTextColor || defaults.destructiveTextColor,

      // Новые маппинги
      sectionHeaderTextColor: sectionHeaderTextColor || defaults.sectionHeaderTextColor,
      sectionSeparatorColor: sectionSeparatorColor || defaults.sectionSeparatorColor,
      subtitleTextColor: subtitleTextColor || defaults.subtitleTextColor,
      bottomBarBgColor: bottomBarBgColor || defaults.bottomBarBgColor,
    };

    return createTheme({
      palette: {
        mode: isDark ? 'dark' : 'light',
        primary: {
          main: c.buttonColor,
          contrastText: c.buttonTextColor,
        },
        secondary: {
          main: c.accentTextColor,
        },
        background: {
          default: c.secondaryBgColor,
          paper: c.sectionBgColor,
        },
        text: {
          primary: c.textColor,
          secondary: c.hintColor, // Или c.subtitleTextColor, если захочешь
        },
        error: {
          main: c.destructiveTextColor,
        },
        success: {
          main: '#10b981',
        },
        info: {
          main: c.buttonColor,
        },
        // Используем цвет разделителя из SDK
        divider: isDark ? 'rgba(255, 255, 255, 0.12)' : c.sectionSeparatorColor,
      },
      typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        h6: {
          fontSize: '1.125rem',
          fontWeight: 600,
          lineHeight: 1.4,
        },
        subtitle1: {
          fontSize: '1rem',
          fontWeight: 500,
          lineHeight: 1.5,
        },
        subtitle2: {
          fontSize: '0.875rem',
          fontWeight: 600,
          lineHeight: 1.5,
        },
        body1: {
          fontSize: '0.875rem',
          lineHeight: 1.5,
        },
        body2: {
          fontSize: '0.813rem',
          lineHeight: 1.5,
        },
        caption: {
          fontSize: '0.75rem',
          lineHeight: 1.4,
        },
      },
      shape: {
        borderRadius: 12,
      },
      components: {
        MuiCssBaseline: {
          styleOverrides: {
            body: {
              backgroundColor: c.secondaryBgColor,
              color: c.textColor,
            },
          },
        },
        MuiAppBar: {
          styleOverrides: {
            root: {
              backgroundColor: c.headerBgColor,
              color: c.textColor,
            },
          },
          defaultProps: {
            elevation: 0,
          },
        },
        MuiCardContent: {
          styleOverrides: {
            root: {
              padding: 16,
              "&:last-child": {
                paddingBottom: 16,
              },
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundColor: c.sectionBgColor, // Твой оригинальный цвет без lighten
              borderRadius: 12,
            },
          },
          defaultProps: {
            elevation: 0,
          },
        },
        MuiButton: {
          styleOverrides: {
            root: {
              textTransform: 'none',
              borderRadius: 10,
              fontWeight: 500,
              fontSize: '0.938rem',
            },
            contained: {
              boxShadow: 'none',
              '&:hover': {
                boxShadow: 'none',
              },
            },
            sizeLarge: {
              padding: '12px 24px',
              fontSize: '1rem',
            },
          },
        },
        MuiIconButton: {
          styleOverrides: {
            root: {
              borderRadius: 10,
            },
          },
        },
        MuiTab: {
          styleOverrides: {
            root: {
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '0.875rem',
              minHeight: 48,
            },
          },
        },
        MuiTabs: {
          styleOverrides: {
            root: {
              minHeight: 48,
            },
          },
        },
        MuiLinearProgress: {
          styleOverrides: {
            root: {
              borderRadius: 4,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
            },
          },
        },
        MuiChip: {
          styleOverrides: {
            root: {
              borderRadius: 8,
              fontWeight: 500,
            },
            sizeSmall: {
              fontSize: '0.75rem',
            },
          },
        },
        // Единственное, что я поменял в компонентах - это добавил цвета в TextField, как ты просил сообщением ранее.
        // Остальное как в оригинале.
        MuiTextField: {
          defaultProps: {
            variant: 'outlined',
          },
          styleOverrides: {
            root: {
              '& .MuiOutlinedInput-root': {
                borderRadius: 10,
                backgroundColor: c.bgColor, // Чтобы поле не сливалось
                '& fieldset': {
                  borderColor: c.hintColor,
                },
                '&:hover fieldset': {
                  borderColor: c.textColor,
                },
                '&.Mui-focused fieldset': {
                  borderColor: c.buttonColor,
                }
              },
              '& .MuiInputLabel-root': {
                color: c.hintColor,
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: c.buttonColor,
              },
              '& .MuiOutlinedInput-input': {
                color: c.textColor,
              }
            },
          },
        },
        MuiSelect: {
          styleOverrides: {
            root: {
              borderRadius: 10,
            },
          },
        },
        MuiDialog: {
          styleOverrides: {
            paper: {
              borderRadius: 16,
            },
          },
        },
        MuiAlert: {
          styleOverrides: {
            root: {
              borderRadius: 10,
            },
          },
        },
      },
    });
  }, [
    isDark, bgColor, secondaryBgColor, textColor, hintColor, linkColor,
    buttonColor, buttonTextColor, headerBgColor, accentTextColor,
    sectionBgColor, destructiveTextColor,
    sectionHeaderTextColor, sectionSeparatorColor, subtitleTextColor, bottomBarBgColor
  ]);

  return theme;
}
