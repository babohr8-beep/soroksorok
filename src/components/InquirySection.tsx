import { useEffect, useState, type FormEvent } from 'react';
import { INQUIRY_TYPES, STORE_INFO } from '../data/sorokData';
import {
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';
import { Reveal } from './Reveal';

interface InquirySectionProps {
  prefillType: string;
  prefillNote: string;
}

interface FormState {
  name: string;
  phone: string;
  type: string;
  date: string;
  quantity: string;
  note: string;
}

interface Receipt {
  refCode: string;
  submittedAt: string;
  data: FormState;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  type: INQUIRY_TYPES[0],
  date: '',
  quantity: '',
  note: '',
};

export function InquirySection({
  prefillType,
  prefillNote,
}: InquirySectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  useEffect(() => {
    if (prefillType || prefillNote) {
      setReceipt(null);
      setForm((prev) => ({
        ...prev,
        type: prefillType || prev.type,
        note: prefillNote || prev.note,
      }));
    }
  }, [prefillType, prefillNote]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      nextErrors.name = '성함 또는 기관명을 입력해 주세요.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 9) {
      nextErrors.phone = '연락 가능한 전화번호를 입력해 주세요.';
    }
    if (!form.date) {
      nextErrors.date = '희망 수령일 또는 방문 일정을 선택해 주세요.';
    }
    if (!form.quantity.trim()) {
      nextErrors.quantity = '희망 수량 또는 인원을 입력해 주세요.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const now = new Date();
    const formatted = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    setReceipt({
      refCode: `SR-2026-${suffix}`,
      submittedAt: formatted,
      data: { ...form },
    });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setReceipt(null);
  };

  return (
    <section
      id="inquiry"
      className="relative py-20 md:py-28 lg:py-32 subtle-grain"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial info column */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] text-[#A86452]">
                예약 및 단체 문의
              </p>
              <h2 className="font-display text-3xl md:text-[38px] font-medium leading-[1.32] tracking-[-0.015em] text-[#2B332C]">
                소중한 자리를 위한
                <br />
                떡과 포장을 함께 고민합니다.
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#6E6A63] max-w-md">
                흑임자·단호박·블루베리·말차 떡케이크 예약, 백일떡·돌 답례품 수량 상담,
                쌀찜카스테라와 오란다 선물 구성까지 편하게 남겨 주세요. 평일 영업시간 내에 정성껏 회신드립니다.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#2B332C]/10 text-sm text-[#2B332C]">
              <div className="flex items-start gap-3">
                <PhoneIcon className="w-4 h-4 mt-1 text-[#A86452] shrink-0" />
                <div>
                  <p className="font-medium tabular-nums">{STORE_INFO.phone}</p>
                  <p className="text-xs text-[#6E6A63] mt-0.5">
                    Instagram {STORE_INFO.instagram}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPinIcon className="w-4 h-4 mt-1 text-[#A86452] shrink-0" />
                <div>
                  <p className="font-medium">{STORE_INFO.address}</p>
                  <p className="text-xs text-[#6E6A63] mt-0.5">{STORE_INFO.parking}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ClockIcon className="w-4 h-4 mt-1 text-[#A86452] shrink-0" />
                <div>
                  <p className="font-medium tabular-nums">{STORE_INFO.hours}</p>
                  <p className="text-xs text-[#6E6A63] mt-0.5">{STORE_INFO.closed}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right glass inquiry form */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="glass-panel-strong rounded-[24px] p-6 sm:p-8 md:p-10">
              {receipt ? (
                <div className="space-y-6 py-4">
                  <div className="flex items-center gap-3 text-[#2B332C]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2B332C]/8 text-[#A86452]">
                      <CheckCircleIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#A86452] tabular-nums">
                        접수 번호 {receipt.refCode}
                      </p>
                      <h3 className="font-display text-xl md:text-2xl font-medium">
                        문의가 정성스럽게 접수되었습니다.
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm leading-[1.75] text-[#6E6A63]">
                    남겨주신 내용과 일정 가능 여부를 확인한 뒤,{' '}
                    <span className="font-medium text-[#2B332C] tabular-nums">
                      {receipt.data.phone}
                    </span>
                    로 영업시간 내 연락드리겠습니다.
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 border-y border-[#2B332C]/10 py-5 text-sm">
                    <div>
                      <dt className="text-xs text-[#6E6A63]">주문자</dt>
                      <dd className="mt-1 font-medium text-[#2B332C]">
                        {receipt.data.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6A63]">문의 유형</dt>
                      <dd className="mt-1 font-medium text-[#2B332C]">
                        {receipt.data.type}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6A63]">희망 일정</dt>
                      <dd className="mt-1 font-medium text-[#2B332C] tabular-nums">
                        {receipt.data.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6E6A63]">희망 수량·인원</dt>
                      <dd className="mt-1 font-medium text-[#2B332C]">
                        {receipt.data.quantity}
                      </dd>
                    </div>
                    {receipt.data.note.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#6E6A63]">요청 사항</dt>
                        <dd className="mt-1 text-[#2B332C] leading-relaxed">
                          {receipt.data.note}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-[#6E6A63] tabular-nums">
                      접수 일시 · {receipt.submittedAt}
                    </span>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-[#2B332C]/20 px-5 py-2.5 text-sm font-medium text-[#2B332C] transition-colors hover:border-[#A86452] hover:text-[#A86452]"
                    >
                      추가 문의 작성하기
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-medium text-[#2B332C] mb-2"
                      >
                        이름 · 기관명 <span className="text-[#A86452]">*</span>
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="예: 김민지"
                        autoComplete="name"
                        className="w-full min-h-11 rounded-[14px] border border-[#2B332C]/14 bg-[#FFFDF9]/80 px-4 py-2.5 text-sm text-[#2B332C] placeholder:text-[#6E6A63]/60 transition-colors focus:border-[#A86452] focus:outline-none focus:ring-2 focus:ring-[#A86452]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#A86452]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-medium text-[#2B332C] mb-2"
                      >
                        연락처 <span className="text-[#A86452]">*</span>
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="010-1234-5678"
                        autoComplete="tel"
                        className="w-full min-h-11 rounded-[14px] border border-[#2B332C]/14 bg-[#FFFDF9]/80 px-4 py-2.5 text-sm text-[#2B332C] placeholder:text-[#6E6A63]/60 tabular-nums transition-colors focus:border-[#A86452] focus:outline-none focus:ring-2 focus:ring-[#A86452]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#A86452]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-type"
                      className="block text-xs font-medium text-[#2B332C] mb-2"
                    >
                      문의 유형
                    </label>
                    <select
                      id="inq-type"
                      value={form.type}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, type: e.target.value }))
                      }
                      className="w-full min-h-11 rounded-[14px] border border-[#2B332C]/14 bg-[#FFFDF9]/80 px-4 py-2.5 text-sm text-[#2B332C] transition-colors focus:border-[#A86452] focus:outline-none focus:ring-2 focus:ring-[#A86452]/20"
                    >
                      {INQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inq-date"
                        className="block text-xs font-medium text-[#2B332C] mb-2"
                      >
                        희망 일정 <span className="text-[#A86452]">*</span>
                      </label>
                      <input
                        id="inq-date"
                        type="date"
                        value={form.date}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, date: e.target.value }));
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        className="w-full min-h-11 rounded-[14px] border border-[#2B332C]/14 bg-[#FFFDF9]/80 px-4 py-2.5 text-sm text-[#2B332C] tabular-nums transition-colors focus:border-[#A86452] focus:outline-none focus:ring-2 focus:ring-[#A86452]/20"
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-[#A86452]">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inq-quantity"
                        className="block text-xs font-medium text-[#2B332C] mb-2"
                      >
                        희망 수량 · 인원 <span className="text-[#A86452]">*</span>
                      </label>
                      <input
                        id="inq-quantity"
                        type="text"
                        value={form.quantity}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, quantity: e.target.value }));
                          if (errors.quantity) {
                            setErrors((prev) => ({ ...prev, quantity: undefined }));
                          }
                        }}
                        placeholder="예: 답례 40세트 / 2인 방문"
                        className="w-full min-h-11 rounded-[14px] border border-[#2B332C]/14 bg-[#FFFDF9]/80 px-4 py-2.5 text-sm text-[#2B332C] placeholder:text-[#6E6A63]/60 transition-colors focus:border-[#A86452] focus:outline-none focus:ring-2 focus:ring-[#A86452]/20"
                      />
                      {errors.quantity && (
                        <p className="mt-1.5 text-xs text-[#A86452]">{errors.quantity}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-note"
                      className="block text-xs font-medium text-[#2B332C] mb-2"
                    >
                      추가 요청 사항
                    </label>
                    <textarea
                      id="inq-note"
                      rows={4}
                      value={form.note}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, note: e.target.value }))
                      }
                      placeholder="당도 조절, 견과류·콩 알레르기 여부, 보자기 색상 및 감사 띠지 문구 등을 편하게 적어 주세요."
                      className="w-full rounded-[14px] border border-[#2B332C]/14 bg-[#FFFDF9]/80 px-4 py-3 text-sm leading-relaxed text-[#2B332C] placeholder:text-[#6E6A63]/60 resize-none transition-colors focus:border-[#A86452] focus:outline-none focus:ring-2 focus:ring-[#A86452]/20"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#6E6A63]">
                      입력하신 연락처는 상담 회신 목적으로만 사용됩니다.
                    </p>
                    <button
                      type="submit"
                      className="min-h-12 w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-[#A86452] px-8 py-3 text-sm font-medium text-[#F7F4EE] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#2B332C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A86452] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F4EE] cursor-pointer"
                    >
                      문의 접수하기
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
