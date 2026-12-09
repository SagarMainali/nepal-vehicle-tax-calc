import { describe, it, expect } from 'vitest';
import NepaliDate from 'nepali-date-converter';
import { calculateBluebookExpense } from './calculateBluebook';

function bsToAd(bsDateStr: string): Date {
  const [y, m, d] = bsDateStr.split('-').map(Number);
  return new NepaliDate(y, m - 1, d).toJsDate();
}

describe('Nepal Bluebook Expense & Fine Calculator Engine', () => {
  it('1. On-time renewal within 90-day grace period (Bagmati 150cc Bike)', () => {
    const res = calculateBluebookExpense({
      province: 'bagmati',
      category: 'bike',
      engineSpec: 150,
      expiryDateBs: '2083-05-01', // Bhadra 1, 2083
      paymentDateAd: bsToAd('2083-06-15'), // Ashoj 15, 2083 (44 days later)
      includeInsurance: true,
    });

    expect(res.timeline.isOverdue).toBe(false);
    expect(res.totalBaseTax).toBe(5000);
    expect(res.totalTaxFine).toBe(0);
    expect(res.renewalFee).toBe(300);
    expect(res.renewalFeeFine).toBe(0);
    expect(res.insuranceAmount).toBe(1941); // 150-250cc tier
    expect(res.grandTotal).toBe(7241);
  });

  it('2. The "Grace Period Trap": Jestha expiry cut short at Ashar end (Koshi Province)', () => {
    const res = calculateBluebookExpense({
      province: 'koshi',
      category: 'bike',
      engineSpec: 125,
      expiryDateBs: '2082-02-15', // Jestha 15, 2082
      paymentDateAd: bsToAd('2082-04-05'), // Shrawan 5, 2082 (only ~50 days after expiry, but crossed Ashar!)
      includeInsurance: false,
    });

    // Raw 90 days would have reached Bhadra, but Koshi cuts off at Ashar end 2082
    expect(res.timeline.wasCutOffByFiscalYear).toBe(true);
    expect(res.timeline.daysCutShort).toBeGreaterThan(35);
    expect(res.timeline.isOverdue).toBe(true);
    // Crossed into FY 2082/83, so user pays both 2081/82 (with 20% Koshi fine) + 2082/83
    expect(res.fiscalYearBreakdown).toHaveLength(2);
    expect(res.fiscalYearBreakdown[0].fineRatePercent).toBe(20);
  });

  it('3. Same-FY late escalation: 5% (<=30d) and 10% (31-75d) in Bagmati', () => {
    // Expiry: Shrawan 1, 2083 -> 90-day grace ends around Kartik 1, 2083
    const res5Percent = calculateBluebookExpense({
      province: 'bagmati',
      category: 'car',
      engineSpec: 1200, // 25,000 NPR slab
      expiryDateBs: '2083-04-01',
      paymentDateAd: bsToAd('2083-07-15'), // ~15 days after grace period
      includeInsurance: false,
    });

    expect(res5Percent.fiscalYearBreakdown[0].fineRatePercent).toBe(5);
    expect(res5Percent.totalTaxFine).toBe(1250); // 5% of 25,000
    expect(res5Percent.renewalFeeFine).toBe(500); // 100% penalty on 500 renewal fee

    const res10Percent = calculateBluebookExpense({
      province: 'bagmati',
      category: 'car',
      engineSpec: 1200,
      expiryDateBs: '2083-04-01',
      paymentDateAd: bsToAd('2083-08-20'), // ~50 days after grace period
      includeInsurance: false,
    });

    expect(res10Percent.fiscalYearBreakdown[0].fineRatePercent).toBe(10);
    expect(res10Percent.totalTaxFine).toBe(2500);
  });

  it('4. Multi-year arrears across 3 fiscal years (Bagmati TMIS: 32% + 32% + 20%)', () => {
    const res = calculateBluebookExpense({
      province: 'bagmati',
      category: 'bike',
      engineSpec: 200, // 6,500 NPR slab
      expiryDateBs: '2081-05-10', // FY 2081/82
      paymentDateAd: bsToAd('2083-08-15'), // Paying in Mangsir 2083 (FY 2083/84)
      includeInsurance: false,
    });

    // FY 2081/82 (32%) + FY 2082/83 (32%) + active FY 2083/84 (20% grace forfeited)
    expect(res.fiscalYearBreakdown).toHaveLength(3);
    expect(res.fiscalYearBreakdown[0].fineRatePercent).toBe(32);
    expect(res.fiscalYearBreakdown[1].fineRatePercent).toBe(32);
    expect(res.fiscalYearBreakdown[2].fineRatePercent).toBe(20);
    expect(res.totalBaseTax).toBe(6500 * 3);
    expect(res.totalTaxFine).toBe(Math.round(6500 * 0.84)); // Rs. 5,460
  });

  it('5. Madhesh EV exception (taxed by NPR price) & Lumbini 20% EV rebate', () => {
    const madheshEv = calculateBluebookExpense({
      province: 'madhesh',
      category: 'ev_car',
      engineSpec: 4200000, // NPR 42 Lakhs -> falls in <= 50 Lakh slab (15,000 NPR)
      expiryDateBs: '2083-06-01',
      paymentDateAd: bsToAd('2083-06-15'),
      includeInsurance: false,
    });
    expect(madheshEv.totalBaseTax).toBe(15000);

    const lumbiniEv = calculateBluebookExpense({
      province: 'lumbini',
      category: 'ev_car',
      engineSpec: 99, // <= 125 kW slab (17,000 NPR) minus 20% Lumbini EV rebate = 13,600 NPR
      expiryDateBs: '2083-06-01',
      paymentDateAd: bsToAd('2083-06-15'),
      includeInsurance: false,
    });
    expect(lumbiniEv.totalBaseTax).toBe(13600);
  });

  it('6. Gandaki stepped escalation (40% -> 60% per missed fiscal year)', () => {
    const res = calculateBluebookExpense({
      province: 'gandaki',
      category: 'bike',
      engineSpec: 150, // 5,000 NPR slab
      expiryDateBs: '2081-05-01', // FY 2081/82
      paymentDateAd: bsToAd('2083-08-15'), // Paying in FY 2083/84 (2 elapsed FYs)
      includeInsurance: false,
    });

    expect(res.fiscalYearBreakdown[0].fineRatePercent).toBe(60); // 20 + (2 * 20)
    expect(res.fiscalYearBreakdown[1].fineRatePercent).toBe(40); // 20 + (1 * 20)
    expect(res.fiscalYearBreakdown[2].fineRatePercent).toBe(20); // Active FY forfeits grace period due to arrears
  });

  it('7. Matches eSewa/TMIS exact multi-year penalty (164cc bike: 2081/09/17 & 2082/09/17)', () => {
    // Case A: Expiry 2081/09/17 -> 32% + 32% + 20% = 84% of 6,500 = Rs. 5,460
    const res2081 = calculateBluebookExpense({
      province: 'bagmati',
      category: 'bike',
      engineSpec: 164,
      expiryDateBs: '2081-09-17',
      paymentDateAd: bsToAd('2083-08-18'),
      includeInsurance: false,
    });
    expect(res2081.totalTaxFine).toBe(5460);

    // Case B: Expiry 2082/09/17 -> 32% + 20% = 52% of 6,500 = Rs. 3,380
    const res2082 = calculateBluebookExpense({
      province: 'bagmati',
      category: 'bike',
      engineSpec: 164,
      expiryDateBs: '2082-09-17',
      paymentDateAd: bsToAd('2083-08-18'),
      includeInsurance: false,
    });
    expect(res2082.totalTaxFine).toBe(3380);
  });
});
