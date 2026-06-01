import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native';

interface Props extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'outline';
}

export function Button({ title, variant = 'primary', ...props }: Props) {
  const base = 'rounded-xl py-3 px-6 items-center';
  const styles = {
    primary: `${base} bg-blue-600`,
    outline: `${base} border border-blue-600`,
  };
  const textStyles = {
    primary: 'text-white font-semibold text-base',
    outline: 'text-blue-600 font-semibold text-base',
  };

  return (
    <TouchableOpacity className={styles[variant]} activeOpacity={0.8} {...props}>
      <Text className={textStyles[variant]}>{title}</Text>
    </TouchableOpacity>
  );
}
