import React, { useState } from 'react';
import { ArrowLeft, Info, ChevronRight, Wallet, CreditCard, BarChart2, Shield, Box, DollarSign, MapPin, Clock, TrendingUp } from 'lucide-react';

// --- Компоненты UI со стилями ---

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const baseStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    fontWeight: '500',
    fontSize: '16px',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'center',
    opacity: disabled ? 0.5 : 1
  };

  const variants = {
    primary: {
      backgroundColor: '#EB0029',
      color: 'white',
      boxShadow: '0 2px 4px rgba(235, 0, 41, 0.2)'
    },
    secondary: {
      backgroundColor: 'white',
      color: '#333',
      border: '2px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#EB0029',
      border: '2px solid #EB0029'
    },
    success: {
      backgroundColor: '#10b981',
      color: 'white',
      boxShadow: '0 2px 4px rgba(16, 185, 129, 0.2)'
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{...baseStyle, ...variants[variant]}}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className = '', style = {} }) => (
  <div style={{
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '16px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    marginBottom: '12px',
    ...style
  }}>
    {children}
  </div>
);

const Header = ({ title, onBack }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    padding: '16px',
    backgroundColor: 'white',
    borderBottom: '1px solid #f3f4f6',
    position: 'sticky',
    top: 0,
    zIndex: 10
  }}>
    {onBack && (
      <button
        onClick={onBack}
        style={{
          marginRight: '12px',
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '4px',
          borderRadius: '4px'
        }}
      >
        <ArrowLeft size={24} color="#6b7280" />
      </button>
    )}
    <h1 style={{
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    }}>{title}</h1>
    <div style={{ marginLeft: 'auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
        <span style={{
          backgroundColor: '#EB0029',
          color: 'white',
          fontSize: '10px',
          fontWeight: 'bold',
          padding: '2px 4px'
        }}>ФИН</span>
        <span style={{
          fontSize: '8px',
          color: '#6b7280',
          fontWeight: 'bold',
          letterSpacing: '0.5px'
        }}>УСЛУГИ</span>
      </div>
    </div>
  </div>
);

const GraphMock = () => (
  <div style={{ marginTop: '16px', marginBottom: '8px' }}>
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '12px',
      color: '#9ca3af',
      marginBottom: '8px'
    }}>
      <span style={{
        backgroundColor: '#dbeafe',
        color: '#1d4ed8',
        padding: '2px 8px',
        borderRadius: '12px',
        fontSize: '10px'
      }}>3 мес</span>
      <span>6 мес</span>
      <span>1 год</span>
      <span>3 года</span>
      <span>5 лет</span>
    </div>
    <div style={{
      height: '128px',
      width: '100%',
      backgroundColor: '#f9fafb',
      borderRadius: '8px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'flex-end'
    }}>
      <svg viewBox="0 0 300 100" style={{ width: '100%', height: '100%' }} preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{stopColor:'#7A85FF', stopOpacity:0.3}} />
            <stop offset="100%" style={{stopColor:'#FFFFFF', stopOpacity:0}} />
          </linearGradient>
        </defs>
        <path d="M0,80 Q30,75 50,60 T100,50 T150,55 T200,30 T250,40 T300,10 V100 H0 Z" fill="url(#grad)" />
        <path d="M0,80 Q30,75 50,60 T100,50 T150,55 T200,30 T250,40 T300,10" fill="none" stroke="#526ED3" strokeWidth="2" />
      </svg>
      <div style={{
        position: 'absolute',
        top: '8px',
        right: '8px',
        backgroundColor: 'white',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        color: '#374151'
      }}>
        7455,01 ₽
      </div>
    </div>
  </div>
);

const ProgressBar = ({ current, target, label }) => {
  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: '12px',
        marginBottom: '4px'
      }}>
        <span style={{ color: '#6b7280' }}>{label}</span>
        <span style={{ fontWeight: '500' }}>{current.toFixed(2)}г / {target}г</span>
      </div>
      <div style={{
        width: '100%',
        height: '8px',
        backgroundColor: '#f3f4f6',
        borderRadius: '4px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          backgroundColor: percentage >= 100 ? '#10b981' : '#EB0029',
          transition: 'width 0.3s ease',
          borderRadius: '4px'
        }} />
      </div>
    </div>
  );
};

const CountdownTimer = ({ targetDate }) => {
  // Упрощенная версия без useEffect
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const difference = target - now;

  if (difference > 0) {
    const months = Math.floor(difference / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    return `${months} мес ${days} дн`;
  } else {
    return 'Доступно';
  }
};

// --- Основной компонент Прототипа ---

const Prototype = () => {
  const [screen, setScreen] = useState('home');
  const [goldBalance, setGoldBalance] = useState(1.5);
  const [buyMode, setBuyMode] = useState('qty');
  const [buyAmount, setBuyAmount] = useState('1');
  const [paymentMethod, setPaymentMethod] = useState('sbp');

  const pricePerGram = 7455;
  const discountPrice = Math.round(pricePerGram * 0.95);

  // 6 месяцев от текущей даты
  const unlockDate = new Date();
  unlockDate.setMonth(unlockDate.getMonth() + 6);

  const isUnlocked = new Date() >= unlockDate;
  const minGoldForBar = 100;

  // Экран 1: Главная
  const ScreenHome = () => (
    <div style={{
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '80px'
    }}>
      <Header title="Цифровое золото" />

      <div style={{ padding: '16px' }}>
        {/* Преимущества */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          marginBottom: '16px'
        }}>
          {[
            { icon: Shield, text: "Защита от инфляции" },
            { icon: Box, text: "Простое хранение" },
            { icon: DollarSign, text: "Высокая ликвидность" }
          ].map((item, i) => (
            <Card key={i} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '96px',
              padding: '8px',
              marginBottom: 0
            }}>
              <item.icon style={{ color: '#EB0029', marginBottom: '8px' }} size={24} />
              <span style={{
                fontSize: '10px',
                textAlign: 'center',
                lineHeight: '1.2',
                fontWeight: '500',
                color: '#374151'
              }}>{item.text}</span>
            </Card>
          ))}
        </div>

        <Card>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '8px'
          }}>
            <h2 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              margin: 0
            }}>RuGOLD</h2>
            <span style={{
              color: '#059669',
              fontSize: '14px',
              fontWeight: '500'
            }}>+59,85%</span>
          </div>
          <p style={{
            fontSize: '12px',
            color: '#9ca3af',
            margin: '0 0 8px 0'
          }}>Курс золота на ЦБ РФ</p>
          <h3 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            margin: '0 0 4px 0'
          }}>{pricePerGram.toLocaleString()} ₽</h3>
          <GraphMock />
        </Card>

        {/* Описание цифрового золота */}
        <div style={{
          backgroundColor: '#eff6ff',
          padding: '16px',
          borderRadius: '12px',
          border: '1px solid #bfdbfe',
          display: 'flex',
          alignItems: 'flex-start'
        }}>
          <Info style={{ color: '#3b82f6', marginRight: '8px', flexShrink: 0 }} size={20} />
          <div>
            <p style={{
              fontSize: '12px',
              color: '#1e40af',
              margin: '0 0 8px 0',
              lineHeight: '1.4',
              fontWeight: '500'
            }}>
              <strong>Цифровое золото</strong> - это токен, по которому вы покупаете золото, которое будет добыто через несколько месяцев.
            </p>
            <p style={{
              fontSize: '11px',
              color: '#1e40af',
              margin: 0,
              lineHeight: '1.3'
            }}>
              За счет этого вы покупаете его дешевле и получаете мгновенную выгоду в момент, когда оно приезжает в хранилище. После чего можете либо продать его, либо забрать слиток, погасив токен при достаточном количестве золота.
            </p>
          </div>
        </div>

        {goldBalance > 0 && (
          <Card style={{ marginTop: '16px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '8px'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#10b981',
                marginRight: '8px'
              }} />
              <span style={{
                fontSize: '14px',
                fontWeight: '500',
                color: '#059669'
              }}>Ваш портфель: {goldBalance.toFixed(2)}г золота</span>
            </div>
            <button
              onClick={() => setScreen('portfolio')}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#EB0029',
                fontSize: '12px',
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Посмотреть детали →
            </button>
          </Card>
        )}
      </div>

      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        padding: '16px',
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)'
      }}>
        <Button onClick={() => setScreen('detail')}>Купить токены</Button>
      </div>
    </div>
  );

  // Экран 2: Детали и Цены
  const ScreenDetail = () => (
    <div style={{
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '80px'
    }}>
      <Header title="Обзор цены" onBack={() => setScreen('home')} />
      <div style={{ padding: '16px' }}>

        <div style={{ marginBottom: '24px' }}>
          <div style={{
            backgroundColor: 'white',
            padding: '16px',
            borderRadius: '16px',
            border: '1px solid #e5e7eb',
            marginBottom: '16px'
          }}>
            <span style={{ color: '#6b7280', fontSize: '14px' }}>Цена золота на рынке</span>
            <div style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#9ca3af',
              textDecoration: 'line-through',
              textDecorationColor: '#ef4444',
              textDecorationThickness: '2px'
            }}>
              {pricePerGram.toLocaleString()} ₽
            </div>
            <p style={{
              fontSize: '12px',
              color: '#9ca3af',
              margin: '4px 0 0 0'
            }}>Индекс RuGOLD Московской Биржи</p>
          </div>

          <div style={{
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '16px',
            border: '2px solid #EB0029',
            boxShadow: '0 4px 12px rgba(235, 0, 41, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              backgroundColor: '#EB0029',
              color: 'white',
              fontSize: '10px',
              fontWeight: 'bold',
              padding: '4px 12px',
              borderBottomLeftRadius: '12px'
            }}>
              ВЫГОДА -5%
            </div>
            <span style={{ color: '#111827', fontWeight: '500' }}>Цена покупки токена</span>
            <div style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#EB0029',
              margin: '4px 0'
            }}>
              {discountPrice.toLocaleString()} ₽
            </div>
            <p style={{
              fontSize: '12px',
              color: '#6b7280',
              margin: '8px 0 0 0'
            }}>
              Предзаказ золота по специальной цене. Доступность через <CountdownTimer targetDate={unlockDate} />.
            </p>
          </div>
        </div>

        <GraphMock />

        <div style={{
          fontSize: '12px',
          color: '#6b7280',
          textAlign: 'center',
          padding: '0 16px',
          marginTop: '16px'
        }}>
          Токен обеспечен реальным золотом. Вы можете заказать физический слиток при накоплении 100 г.
        </div>
      </div>

      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        padding: '16px',
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)'
      }}>
        <Button onClick={() => setScreen('buy')}>Оформить заявку</Button>
      </div>
    </div>
  );

  // Экран 3: Форма покупки
  const ScreenBuy = () => {
    const total = buyMode === 'qty'
      ? (parseFloat(buyAmount || 0) * discountPrice)
      : (parseFloat(buyAmount || 0));

    const qtyDisplay = buyMode === 'qty'
      ? buyAmount
      : (parseFloat(buyAmount || 0) / discountPrice).toFixed(4);

    return (
      <div style={{
        backgroundColor: '#f9fafb',
        minHeight: '100vh',
        paddingBottom: '120px'
      }}>
        <Header title="Покупка токенов" onBack={() => setScreen('detail')} />
        <div style={{ padding: '16px' }}>

          <Card>
            <h2 style={{
              fontWeight: 'bold',
              marginBottom: '16px',
              fontSize: '16px'
            }}>Оформление заявки</h2>

            {/* Toggle */}
            <div style={{
              display: 'flex',
              backgroundColor: '#f3f4f6',
              padding: '4px',
              borderRadius: '8px',
              marginBottom: '24px'
            }}>
              <button
                style={{
                  flex: 1,
                  padding: '6px 12px',
                  fontSize: '14px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: buyMode === 'qty' ? 'white' : 'transparent',
                  color: buyMode === 'qty' ? 'black' : '#6b7280',
                  boxShadow: buyMode === 'qty' ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none'
                }}
                onClick={() => {setBuyMode('qty'); setBuyAmount('1');}}
              >
                По количеству
              </button>
              <button
                style={{
                  flex: 1,
                  padding: '6px 12px',
                  fontSize: '14px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backgroundColor: buyMode === 'sum' ? 'white' : 'transparent',
                  color: buyMode === 'sum' ? 'black' : '#6b7280',
                  boxShadow: buyMode === 'sum' ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none'
                }}
                onClick={() => {setBuyMode('sum'); setBuyAmount('7082');}}
              >
                По сумме
              </button>
            </div>

            {/* Input */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                fontSize: '12px',
                color: '#6b7280',
                display: 'block',
                marginBottom: '4px'
              }}>
                {buyMode === 'qty' ? 'Количество токенов (г золота)' : 'Сумма (₽)'}
              </label>
              <input
                type="number"
                value={buyAmount}
                onChange={(e) => setBuyAmount(e.target.value)}
                style={{
                  width: '100%',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  padding: '8px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '4px',
                  border: '1px solid #e5e7eb',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#EB0029'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <div style={{
                textAlign: 'right',
                fontSize: '12px',
                color: '#9ca3af',
                marginTop: '4px'
              }}>
                {buyMode === 'qty' ? `≈ ${total.toLocaleString()} ₽` : `≈ ${qtyDisplay} г золота`}
              </div>
            </div>

            {/* Оплата */}
            <div style={{
              borderTop: '1px solid #f3f4f6',
              paddingTop: '16px',
              marginTop: '16px'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '8px'
              }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '500'
                }}>Способ оплаты</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px',
                  borderRadius: '12px',
                  border: paymentMethod === 'wallet' ? '2px solid #EB0029' : '1px solid #e5e7eb',
                  backgroundColor: paymentMethod === 'wallet' ? '#fef2f2' : 'white',
                  marginBottom: '8px',
                  cursor: 'pointer'
                }}
                onClick={() => setPaymentMethod('wallet')}
              >
                <Wallet style={{ marginRight: '12px', color: '#6b7280' }} size={20} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>Кошелек Финуслуг</div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>Баланс: 1 009,52 ₽</div>
                </div>
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: paymentMethod === 'wallet' ? '4px solid #EB0029' : '1px solid #d1d5db',
                  backgroundColor: 'white'
                }}></div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px',
                  borderRadius: '12px',
                  border: paymentMethod === 'sbp' ? '2px solid #EB0029' : '1px solid #e5e7eb',
                  backgroundColor: paymentMethod === 'sbp' ? '#fef2f2' : 'white',
                  cursor: 'pointer'
                }}
                onClick={() => setPaymentMethod('sbp')}
              >
                <div style={{
                  width: '20px',
                  height: '20px',
                  marginRight: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '8px',
                  backgroundColor: 'black',
                  color: 'white',
                  borderRadius: '2px'
                }}>SBP</div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>Через СБП</div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280'
                  }}>Без комиссии</div>
                </div>
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: paymentMethod === 'sbp' ? '4px solid #EB0029' : '1px solid #d1d5db',
                  backgroundColor: 'white'
                }}></div>
              </div>
            </div>

            {/* Warning if Wallet selected but insufficient funds */}
            {paymentMethod === 'wallet' && total > 1009.52 && (
              <div style={{
                marginTop: '12px',
                backgroundColor: '#fffbeb',
                color: '#92400e',
                fontSize: '12px',
                padding: '12px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'flex-start'
              }}>
                <Info size={14} style={{ marginTop: '2px', marginRight: '8px', flexShrink: 0 }} />
                Недостаточно средств на Кошельке. Выберите СБП или пополните счет.
              </div>
            )}
          </Card>

          <div style={{
            backgroundColor: '#fffbeb',
            padding: '12px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'flex-start'
          }}>
            <Clock size={16} style={{
              color: '#b45309',
              marginTop: '2px',
              marginRight: '8px',
              flexShrink: 0
            }} />
            <p style={{
              fontSize: '12px',
              color: '#92400e',
              margin: 0
            }}>
              Золото будет доступно для продажи и получения через <CountdownTimer targetDate={unlockDate} />. До этого токены можно только накапливать.
            </p>
          </div>
        </div>

        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          padding: '16px',
          backgroundColor: 'white',
          borderTop: '1px solid #e5e7eb',
          boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '14px',
            marginBottom: '8px'
          }}>
            <span style={{ color: '#6b7280' }}>Итого к оплате:</span>
            <span style={{ fontWeight: 'bold' }}>{total.toLocaleString()} ₽</span>
          </div>
          <Button
            disabled={paymentMethod === 'wallet' && total > 1009.52}
            onClick={() => {
              if(buyMode === 'qty') setGoldBalance(prev => prev + parseFloat(buyAmount));
              else setGoldBalance(prev => prev + (parseFloat(buyAmount)/discountPrice));
              setScreen('portfolio');
            }}
          >
            {paymentMethod === 'sbp' ? 'Купить по СБП' : 'Купить токены'}
          </Button>
        </div>
      </div>
    );
  };

  // Экран 4: Портфель
  const ScreenPortfolio = () => (
    <div style={{
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '80px'
    }}>
       <Header title="Ваш портфель" onBack={() => setScreen('home')} />

       <div style={{ padding: '16px' }}>
         <Card style={{
           display: 'flex',
           flexDirection: 'column',
           alignItems: 'center',
           paddingTop: '32px',
           paddingBottom: '24px'
         }}>
           {/* Gold Token visualization */}
           <div style={{
             display: 'flex',
             flexDirection: 'column',
             alignItems: 'center',
             marginBottom: '24px'
           }}>
             <div style={{
               width: '80px',
               height: '80px',
               background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
               borderRadius: '50%',
               display: 'flex',
               alignItems: 'center',
               justifyContent: 'center',
               marginBottom: '12px',
               boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
             }}>
               <span style={{
                 color: 'white',
                 fontWeight: 'bold',
                 fontSize: '14px'
               }}>TOKEN</span>
             </div>
             <div style={{
               textAlign: 'center'
             }}>
               <div style={{
                 fontSize: '24px',
                 fontWeight: 'bold',
                 color: '#111827'
               }}>{goldBalance.toFixed(2)} г</div>
               <div style={{
                 fontSize: '12px',
                 color: '#6b7280'
               }}>Токенов золота</div>
             </div>
           </div>

           {/* Progress to bar */}
           <div style={{ width: '100%', marginBottom: '24px' }}>
             <ProgressBar
               current={goldBalance}
               target={minGoldForBar}
               label="До слитка"
             />
             {goldBalance >= minGoldForBar ? (
               <div style={{
                 display: 'flex',
                 alignItems: 'center',
                 backgroundColor: '#f0fdf4',
                 color: '#166534',
                 padding: '8px',
                 borderRadius: '8px',
                 fontSize: '12px'
               }}>
                 <div style={{
                   width: '8px',
                   height: '8px',
                   borderRadius: '50%',
                   backgroundColor: '#10b981',
                   marginRight: '8px'
                 }} />
                 Достаточно для заказа слитка!
               </div>
             ) : (
               <div style={{
                 fontSize: '12px',
                 color: '#6b7280',
                 textAlign: 'center'
               }}>
                 Осталось накопить: {(minGoldForBar - goldBalance).toFixed(2)}г
               </div>
             )}
           </div>

           {/* Stats */}
           <div style={{
             display: 'grid',
             gridTemplateColumns: 'repeat(2, 1fr)',
             gap: '16px',
             width: '100%',
             marginBottom: '20px'
           }}>
             <div style={{ textAlign: 'center' }}>
               <div style={{
                 fontSize: '12px',
                 color: '#6b7280',
                 marginBottom: '4px'
               }}>Стоимость</div>
               <div style={{
                 fontSize: '18px',
                 fontWeight: 'bold'
               }}>{(goldBalance * pricePerGram).toLocaleString()}₽</div>
             </div>
             <div style={{ textAlign: 'center' }}>
               <div style={{
                 fontSize: '12px',
                 color: '#6b7280',
                 marginBottom: '4px'
               }}>Доходность</div>
               <div style={{
                 fontSize: '18px',
                 fontWeight: 'bold',
                 color: '#059669'
               }}>+{((goldBalance * (pricePerGram - discountPrice)).toLocaleString())}₽</div>
             </div>
           </div>

           {/* Action buttons */}
           <div style={{
             display: 'grid',
             gridTemplateColumns: 'repeat(2, 1fr)',
             gap: '12px',
             width: '100%',
             marginBottom: '16px'
           }}>
             <Button
               variant="secondary"
               disabled={!isUnlocked}
               onClick={() => setScreen('sell')}
             >
               {isUnlocked ? 'Продать' : 'Продажа через 6 мес'}
             </Button>
             <Button
               variant="secondary"
               onClick={() => setScreen('buy')}
             >
               Купить еще
             </Button>
           </div>

           <Button
            variant={goldBalance >= minGoldForBar && isUnlocked ? 'success' : 'outline'}
            disabled={goldBalance < minGoldForBar || !isUnlocked}
            onClick={() => {
              if (goldBalance >= minGoldForBar && isUnlocked) setScreen('redeem');
            }}
           >
             {goldBalance >= minGoldForBar
               ? (isUnlocked ? 'Забрать слиток' : 'Слиток через 6 мес')
               : `Слиток при ${minGoldForBar}г`}
           </Button>
         </Card>

         {/* Countdown info */}
         {!isUnlocked && (
           <Card>
             <div style={{
               display: 'flex',
               alignItems: 'center',
               marginBottom: '8px'
             }}>
               <Clock style={{ color: '#f59e0b', marginRight: '8px' }} size={16} />
               <span style={{
                 fontSize: '14px',
                 fontWeight: '500'
               }}>Золото созревает</span>
             </div>
             <div style={{
               fontSize: '12px',
               color: '#6b7280',
               lineHeight: '1.4'
             }}>
               Ваше золото будет добыто и доставлено в хранилище через <strong><CountdownTimer targetDate={unlockDate} /></strong>.
               После этого станут доступны продажа и получение физического слитка.
             </div>
           </Card>
         )}

         <Card>
           <h3 style={{
             fontSize: '14px',
             fontWeight: 'bold',
             marginBottom: '16px'
           }}>Динамика стоимости</h3>
           <GraphMock />
         </Card>
       </div>
    </div>
  );

  // Экран 5: Продажа
  const ScreenSell = () => (
    <div style={{
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '80px'
    }}>
      <Header title="Продажа токенов" onBack={() => setScreen('portfolio')} />
      <div style={{ padding: '16px' }}>

        <Card>
          <div style={{
            textAlign: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              fontSize: '16px',
              fontWeight: 'bold',
              marginBottom: '8px'
            }}>Продать токены золота</div>
            <div style={{
              fontSize: '12px',
              color: '#6b7280'
            }}>Доступно: {goldBalance.toFixed(2)}г</div>
          </div>

          <div style={{
            backgroundColor: '#f0fdf4',
            padding: '16px',
            borderRadius: '12px',
            marginBottom: '16px',
            border: '1px solid #bbf7d0'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px'
            }}>
              <span style={{
                fontSize: '14px',
                color: '#166534',
                fontWeight: '500'
              }}>Цена продажи</span>
              <span style={{
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#166534'
              }}>{pricePerGram.toLocaleString()} ₽/г</span>
            </div>
            <div style={{
              fontSize: '12px',
              color: '#166534'
            }}>
              Ваша прибыль: +{((pricePerGram - discountPrice) * goldBalance).toLocaleString()} ₽
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              fontSize: '12px',
              color: '#6b7280',
              display: 'block',
              marginBottom: '4px'
            }}>
              Количество для продажи (г)
            </label>
            <input
              type="number"
              defaultValue={goldBalance.toFixed(2)}
              max={goldBalance}
              style={{
                width: '100%',
                fontSize: '20px',
                fontWeight: 'bold',
                padding: '12px',
                backgroundColor: '#f9fafb',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                outline: 'none'
              }}
            />
          </div>
        </Card>

        <div style={{
          backgroundColor: '#eff6ff',
          padding: '12px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'flex-start'
        }}>
          <TrendingUp size={16} style={{
            color: '#3b82f6',
            marginTop: '2px',
            marginRight: '8px',
            flexShrink: 0
          }} />
          <p style={{
            fontSize: '12px',
            color: '#1e40af',
            margin: 0
          }}>
            Средства поступят на ваш кошелек в течение 1-2 рабочих дней после продажи.
          </p>
        </div>
      </div>

      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        padding: '16px',
        backgroundColor: 'white',
        borderTop: '1px solid #e5e7eb',
        boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)'
      }}>
        <Button
          variant="success"
          onClick={() => {
            alert(`Продано ${goldBalance.toFixed(2)}г золота за ${(goldBalance * pricePerGram).toLocaleString()}₽`);
            setGoldBalance(0);
            setScreen('home');
          }}
        >
          Продать за {(goldBalance * pricePerGram).toLocaleString()}₽
        </Button>
      </div>
    </div>
  );

  // Экран 6: Выбор отделения для получения слитка
  const ScreenRedeem = () => (
    <div style={{
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      paddingBottom: '80px'
    }}>
       <Header title="Получение слитка" onBack={() => setScreen('portfolio')} />

       <div style={{ padding: '16px' }}>
         <div style={{
           fontSize: '14px',
           color: '#6b7280',
           marginBottom: '16px'
         }}>
           Выберите отделение для получения физического слитка весом 100г. Остаток токенов: {(goldBalance - minGoldForBar).toFixed(2)}г
         </div>

         {/* Карта-заглушка */}
         <div style={{
           height: '200px',
           backgroundColor: '#e5e7eb',
           borderRadius: '16px',
           display: 'flex',
           flexDirection: 'column',
           alignItems: 'center',
           justifyContent: 'center',
           marginBottom: '16px',
           position: 'relative',
           overflow: 'hidden'
         }}>
            <MapPin size={32} style={{ color: '#EB0029', marginBottom: '8px' }} />
            <span style={{
              fontSize: '14px',
              color: '#6b7280',
              textAlign: 'center'
            }}>Карта отделений</span>
            <span style={{
              position: 'absolute',
              bottom: '8px',
              backgroundColor: 'white',
              padding: '4px 8px',
              fontSize: '10px',
              borderRadius: '4px',
              boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}>Москва</span>
         </div>

         <div style={{ marginBottom: '16px' }}>
            <Card style={{
              border: '2px solid #EB0029',
              backgroundColor: '#fef2f2'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '8px'
              }}>
                <div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>Центральное Хранилище</div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    marginTop: '4px'
                  }}>Москва, Большой Кисловский пер., 13</div>
                </div>
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '4px solid #EB0029',
                  backgroundColor: 'white'
                }} />
              </div>
              <div style={{
                fontSize: '12px',
                color: '#059669',
                fontWeight: '500'
              }}>✓ Слиток готов к выдаче</div>
            </Card>

            <Card>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '8px'
              }}>
                <div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>Отделение "Сити"</div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    marginTop: '4px'
                  }}>Москва, Пресненская наб., 10</div>
                </div>
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '1px solid #d1d5db',
                  backgroundColor: 'white'
                }} />
              </div>
              <div style={{
                fontSize: '12px',
                color: '#6b7280'
              }}>Под заказ (3-5 дней)</div>
            </Card>

            <Card>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '8px'
              }}>
                <div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>Отделение "Арбат"</div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    marginTop: '4px'
                  }}>Москва, ул. Арбат, 24</div>
                </div>
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '1px solid #d1d5db',
                  backgroundColor: 'white'
                }} />
              </div>
              <div style={{
                fontSize: '12px',
                color: '#6b7280'
              }}>Под заказ (1-2 дня)</div>
            </Card>
         </div>

         <div style={{
           backgroundColor: '#fffbeb',
           padding: '12px',
           borderRadius: '12px',
           display: 'flex',
           alignItems: 'flex-start'
         }}>
           <Info size={16} style={{
             color: '#b45309',
             marginTop: '2px',
             marginRight: '8px',
             flexShrink: 0
           }} />
           <p style={{
             fontSize: '12px',
             color: '#92400e',
             margin: 0
           }}>
             При получении слитка со счета спишется 100г токенов. Документ удостоверяющий личность обязателен.
           </p>
         </div>
       </div>

       <div style={{
         position: 'fixed',
         bottom: 0,
         left: 0,
         width: '100%',
         padding: '16px',
         backgroundColor: 'white',
         borderTop: '1px solid #e5e7eb',
         boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)'
       }}>
         <Button onClick={() => {
           alert("Заявка на получение слитка оформлена! Ожидайте SMS с деталями.");
           setGoldBalance(prev => prev - minGoldForBar);
           setScreen('portfolio');
         }}>
           Подтвердить заявку
         </Button>
       </div>
    </div>
  );

  // Router
  switch(screen) {
    case 'home': return <ScreenHome />;
    case 'detail': return <ScreenDetail />;
    case 'buy': return <ScreenBuy />;
    case 'portfolio': return <ScreenPortfolio />;
    case 'sell': return <ScreenSell />;
    case 'redeem': return <ScreenRedeem />;
    default: return <ScreenHome />;
  }
};

export default Prototype;