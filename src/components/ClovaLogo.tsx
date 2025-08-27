'use client';

interface ClovaLogoProps {
  size: 'small' | 'large' | 'avatar';
  className?: string;
}

export default function ClovaLogo({ size, className = "" }: ClovaLogoProps) {
  const getSizeClasses = () => {
    switch (size) {
      case 'large':
        return {
          leaf: 'w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5',
          positions: {
            top: '-top-1.5 sm:-top-2 md:-top-2.5 left-1/2 transform -translate-x-1/2',
            right: '-right-1.5 sm:-right-2 md:-right-2.5 top-1/2 transform -translate-y-1/2',
            bottom: '-bottom-1.5 sm:-bottom-2 md:-bottom-2.5 left-1/2 transform -translate-x-1/2',
            left: '-left-1.5 sm:-left-2 md:-left-2.5 top-1/2 transform -translate-y-1/2'
          },
          center: 'w-1 h-1 sm:w-1.5 sm:h-1.5 md:w-2 md:h-2'
        };
      case 'small':
        return {
          leaf: 'w-2 h-2',
          positions: {
            top: '-top-1 left-1/2 transform -translate-x-1/2',
            right: '-right-1 top-1/2 transform -translate-y-1/2',
            bottom: '-bottom-1 left-1/2 transform -translate-x-1/2',
            left: '-left-1 top-1/2 transform -translate-y-1/2'
          },
          center: 'w-0.5 h-0.5'
        };
      case 'avatar':
        return {
          leaf: 'w-1 h-1',
          positions: {
            top: '-top-0.5 left-1/2 transform -translate-x-1/2',
            right: '-right-0.5 top-1/2 transform -translate-y-1/2',
            bottom: '-bottom-0.5 left-1/2 transform -translate-x-1/2',
            left: '-left-0.5 top-1/2 transform -translate-y-1/2'
          },
          center: 'w-0.5 h-0.5'
        };
    }
  };

  const sizeClasses = getSizeClasses();

  return (
    <div className={`relative ${className}`}>
      {/* 상단 잎 */}
      <div className={`absolute bg-white rounded-full ${sizeClasses.leaf} ${sizeClasses.positions.top}`} />
      {/* 우측 잎 */}
      <div className={`absolute bg-white rounded-full ${sizeClasses.leaf} ${sizeClasses.positions.right}`} />
      {/* 하단 잎 */}
      <div className={`absolute bg-white rounded-full ${sizeClasses.leaf} ${sizeClasses.positions.bottom}`} />
      {/* 좌측 잎 */}
      <div className={`absolute bg-white rounded-full ${sizeClasses.leaf} ${sizeClasses.positions.left}`} />
      {/* 중앙 줄기 */}
      <div className={`bg-white rounded-full ${sizeClasses.center}`} />
    </div>
  );
}