import { useEffect } from 'react';
import { mainButton, backButton } from '@tma.js/sdk';

// Описываем интерфейс, чтобы работал автокомплит
type MainButtonProps = {
  text?: string;
  bgColor?: string;
  textColor?: string;
  isVisible?: boolean; // Используем родное свойство
  isEnabled?: boolean;
  isLoaderVisible?: boolean;
};

export function useMainButton(
  onClick: () => void,
  params: MainButtonProps
) {
  useEffect(() => {
    if (!mainButton.isMounted()) {
      mainButton.mount();
    }

    mainButton.setParams({
      isVisible: params.isVisible,
      text: params.text,
      bgColor: params.bgColor as any,
      textColor: params.textColor as any,
      isEnabled: params.isEnabled,
      isLoaderVisible: params.isLoaderVisible,
    });

    return () => {
      mainButton.hide();
    };
    // JSON.stringify нужен, чтобы передавать объект params литералом {{...}}
  }, [JSON.stringify(params)]);

  useEffect(() => {
    const off = mainButton.onClick(onClick);
    return () => off();
  }, [onClick]);
}

export function useBackButton(onClick: () => void) {
  useEffect(() => {
    if (!backButton.isMounted()) backButton.mount();

    backButton.show();
    const off = backButton.onClick(onClick);

    return () => {
      backButton.hide();
      off();
    };
  }, [onClick]);
}
