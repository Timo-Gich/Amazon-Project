import {formatCurrency} from '../../scripts/utils/money.js';

describe('test suite: formatCurrency', () => {
    it('converts cents into dollars', () => {
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('handles zero cents', () => {
        expect(formatCurrency(0)).toEqual('0.00');
    });

    it('rounds up correctly', () => {
        expect(formatCurrency(2000.5)).toEqual('20.01');
    });

    it('truncates correctly', () => {
        expect(formatCurrency(2000.4)).toEqual('20.00');
    });
});