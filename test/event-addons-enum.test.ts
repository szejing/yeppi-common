import { describe, expect, test } from 'bun:test';
import {
	EventAddonQuantityMode,
	EventAddonRequirement,
	LineType,
} from '../src/enum';

describe('Event Add-on shared enums', () => {
	test('exposes canonical wire values for EventAddonRequirement and EventAddonQuantityMode', () => {
		expect(Object.values(EventAddonRequirement)).toEqual([
			'optional',
			'compulsory',
		]);
		expect(Object.values(EventAddonQuantityMode)).toEqual([
			'any_qty',
			'follow_ticket_qty',
		]);
		expect(LineType.TICKET).toBe('ticket');
	});
});
